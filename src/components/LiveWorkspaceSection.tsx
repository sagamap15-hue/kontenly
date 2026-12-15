import { useEffect, useMemo, useState } from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import { motion, useReducedMotion } from 'motion/react';
import {
  BarChart2,
  Calendar,
  ExternalLink,
  LogIn,
  LogOut,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  ADMIN_EMAILS,
  auth,
  db,
  FIREBASE_PROJECT_ID,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from '../firebase';

type PlatformType = 'Instagram' | 'TikTok';
type StatusType = 'To Do' | 'In Progress' | 'Published';

interface ContentItemRecord {
  id: string;
  ownerId: string;
  authorName: string;
  title: string;
  platform: PlatformType;
  status: StatusType;
  scheduledDate: string;
  views: number;
  likes: number;
  comments: number;
  shares: number;
  notes: string;
  createdAtMs: number;
  updatedAtMs: number;
}

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function clampMetric(value: string): number {
  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed) || parsed < 0) return 0;
  return Math.min(parsed, 100000000);
}

function generateSafeId(): string {
  const randomPart = Math.random().toString(36).slice(2, 10);
  return `item_${Date.now()}_${randomPart}`;
}

function toMillis(ts: unknown): number {
  if (ts && typeof ts === 'object' && 'toMillis' in ts && typeof (ts as Timestamp).toMillis === 'function') {
    return (ts as Timestamp).toMillis();
  }
  return Date.now();
}

export function LiveWorkspaceSection() {
  const prefersReducedMotion = useReducedMotion();

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authErrorCode, setAuthErrorCode] = useState<string | null>(null);

  const [items, setItems] = useState<ContentItemRecord[]>([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'Semua' | StatusType>('Semua');
  const [asyncError, setAsyncError] = useState<Error | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState<PlatformType>('Instagram');
  const [status, setStatus] = useState<StatusType>('To Do');
  const [scheduledDate, setScheduledDate] = useState(getTodayDateString);
  const [views, setViews] = useState('0');
  const [likes, setLikes] = useState('0');
  const [comments, setComments] = useState('0');
  const [shares, setShares] = useState('0');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formNotice, setFormNotice] = useState<string | null>(null);

  // Throw async Firestore errors to nearest ErrorBoundary
  if (asyncError) {
    throw asyncError;
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser) {
        setAuthError(null);
        setAuthErrorCode(null);
      } else {
        setIsAdmin(false);
        setItems([]);
      }
    });

    getRedirectResult(auth).catch((err: unknown) => {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code: unknown }).code)
          : '';
      if (code === 'auth/unauthorized-domain') {
        const host = typeof window !== 'undefined' ? window.location.hostname : 'domain ini';
        setAuthErrorCode(code);
        setAuthError(
          `Domain "${host}" belum didaftarkan di Authorized domains Firebase Authentication.`,
        );
      }
    });

    return unsubscribe;
  }, []);

  // Determine admin status once user signs in
  useEffect(() => {
    if (!authReady || !user) return;
    let cancelled = false;

    const checkAdmin = async () => {
      const email = user.email?.toLowerCase() ?? '';
      if (user.emailVerified && ADMIN_EMAILS.includes(email)) {
        if (!cancelled) setIsAdmin(true);
        return;
      }
      try {
        const adminDocRef = doc(db, 'admins', user.uid);
        const snap = await getDoc(adminDocRef);
        if (!cancelled) {
          setIsAdmin(snap.exists());
        }
      } catch {
        if (!cancelled) setIsAdmin(false);
      }
    };

    void checkAdmin();
    return () => {
      cancelled = true;
    };
  }, [authReady, user]);

  // Subscribe to Firestore contentItems when authenticated
  useEffect(() => {
    if (!authReady || !user) return;
    setDataLoading(true);

    const collectionPath = 'contentItems';
    const q = isAdmin
      ? query(collection(db, collectionPath), limit(50))
      : query(
          collection(db, collectionPath),
          where('ownerId', '==', user.uid),
          limit(50),
        );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const nextItems: ContentItemRecord[] = snapshot.docs.map((docSnap) => {
          const d = docSnap.data();
          return {
            id: docSnap.id,
            ownerId: String(d.ownerId ?? ''),
            authorName: String(d.authorName ?? 'Pengguna'),
            title: String(d.title ?? ''),
            platform: d.platform === 'TikTok' ? 'TikTok' : 'Instagram',
            status:
              d.status === 'Published' || d.status === 'In Progress'
                ? d.status
                : 'To Do',
            scheduledDate: String(d.scheduledDate ?? getTodayDateString()),
            views: Number(d.views ?? 0),
            likes: Number(d.likes ?? 0),
            comments: Number(d.comments ?? 0),
            shares: Number(d.shares ?? 0),
            notes: String(d.notes ?? ''),
            createdAtMs: toMillis(d.createdAt),
            updatedAtMs: toMillis(d.updatedAt),
          };
        });

        nextItems.sort((a, b) => b.updatedAtMs - a.updatedAtMs);
        setItems(nextItems);
        setDataLoading(false);
      },
      (error) => {
        setDataLoading(false);
        try {
          handleFirestoreError(error, OperationType.LIST, collectionPath);
        } catch (wrapped) {
          setAsyncError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
        }
      },
    );

    return unsubscribe;
  }, [authReady, user, isAdmin]);

  const applyAuthError = (err: unknown) => {
    const code =
      typeof err === 'object' && err !== null && 'code' in err
        ? String((err as { code: unknown }).code)
        : '';
    const host = typeof window !== 'undefined' ? window.location.hostname : 'domain ini';

    if (code === 'auth/popup-closed-by-user') {
      return;
    }

    setAuthErrorCode(code || null);

    if (code === 'auth/unauthorized-domain') {
      setAuthError(
        `Domain "${host}" belum diizinkan oleh Firebase Auth. Tambahkan "${host}" ke Authorized domains di Firebase Console terlebih dahulu.`,
      );
      return;
    }

    if (code === 'auth/popup-blocked' || code === 'auth/cancelled-popup-request') {
      setAuthError(
        'Popup login diblokir oleh browser (sering terjadi di Safari iPhone). Izinkan popup atau pakai tombol Login Mode Redirect di bawah.',
      );
      return;
    }

    if (code === 'auth/operation-not-supported-in-this-environment') {
      setAuthError(
        'Browser ini tidak mendukung popup login. Silakan buka link di Safari atau Chrome secara langsung (bukan browser dalam aplikasi).',
      );
      return;
    }

    if (code === 'auth/network-request-failed') {
      setAuthError('Koneksi internet bermasalah saat menghubungi Firebase. Coba lagi sebentar.');
      return;
    }

    const msg = err instanceof Error ? err.message : '';
    setAuthError(
      msg
        ? `Login gagal (${code || 'unknown'}): pastikan domain sudah diizinkan dan popup tidak diblokir.`
        : 'Login gagal dibuka. Pastikan popup browser tidak diblokir.',
    );
  };

  const handleGoogleSignIn = async () => {
    setAuthLoading(true);
    setAuthError(null);
    setAuthErrorCode(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      applyAuthError(err);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleRedirectSignIn = async () => {
    setAuthLoading(true);
    setAuthError(null);
    setAuthErrorCode(null);
    try {
      await signInWithRedirect(auth, googleProvider);
    } catch (err) {
      applyAuthError(err);
      setAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleCreateItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const cleanTitle = title.trim().slice(0, 120);
    if (!cleanTitle) {
      setFormNotice('Judul konten wajib diisi.');
      return;
    }

    const cleanDate = /^\d{4}-\d{2}-\d{2}$/.test(scheduledDate)
      ? scheduledDate
      : getTodayDateString();
    const cleanNotes = notes.trim().slice(0, 300);
    const cleanAuthor = (user.displayName || user.email?.split('@')[0] || 'Kreator')
      .trim()
      .slice(0, 80);

    const itemId = generateSafeId();
    const path = `contentItems/${itemId}`;
    setSubmitting(true);
    setFormNotice(null);

    try {
      await setDoc(doc(db, 'contentItems', itemId), {
        ownerId: user.uid,
        authorName: cleanAuthor,
        title: cleanTitle,
        platform,
        status,
        scheduledDate: cleanDate,
        views: clampMetric(views),
        likes: clampMetric(likes),
        comments: clampMetric(comments),
        shares: clampMetric(shares),
        notes: cleanNotes,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });

      setTitle('');
      setViews('0');
      setLikes('0');
      setComments('0');
      setShares('0');
      setNotes('');
      setFormNotice('Data tersimpan permanen ke database!');
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, path);
      } catch (wrapped) {
        setAsyncError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleAdvanceStatus = async (item: ContentItemRecord) => {
    const nextStatus: StatusType =
      item.status === 'To Do'
        ? 'In Progress'
        : item.status === 'In Progress'
          ? 'Published'
          : 'To Do';

    const path = `contentItems/${item.id}`;
    try {
      await updateDoc(doc(db, 'contentItems', item.id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, path);
      } catch (wrapped) {
        setAsyncError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  };

  const handleQuickAddViews = async (item: ContentItemRecord, delta: number) => {
    const path = `contentItems/${item.id}`;
    const nextViews = Math.min(item.views + delta, 100000000);
    try {
      await updateDoc(doc(db, 'contentItems', item.id), {
        views: nextViews,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, path);
      } catch (wrapped) {
        setAsyncError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  };

  const handleDeleteItem = async (itemId: string) => {
    const path = `contentItems/${itemId}`;
    try {
      await deleteDoc(doc(db, 'contentItems', itemId));
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, path);
      } catch (wrapped) {
        setAsyncError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    }
  };

  const summary = useMemo(() => {
    const total = items.length;
    const published = items.filter((i) => i.status === 'Published').length;
    const inProgress = items.filter((i) => i.status === 'In Progress').length;
    const todo = items.filter((i) => i.status === 'To Do').length;
    const totalViews = items.reduce((acc, item) => acc + item.views, 0);
    return { total, published, inProgress, todo, totalViews };
  }, [items]);

  const filteredItems = useMemo(() => {
    if (statusFilter === 'Semua') return items;
    return items.filter((i) => i.status === statusFilter);
  }, [items, statusFilter]);

  return (
    <section
      id="workspace"
      className="py-16 sm:py-24 bg-[#B8C5C0]/25 border-b-[2.5px] border-[#111111]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-extrabold tracking-tight text-[#1A1F1C]/75 mb-2">
              Workspace Cloud · Tersimpan di Firebase
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#111111] text-balance">
              Catat konten &amp; pantau datanya langsung di sini.
            </h2>
            <p className="mt-3 text-base sm:text-lg font-medium text-[#1A1F1C]/80 leading-relaxed">
              Semua jadwal dan angka performa yang kamu isi langsung tersimpan aman di Firestore sehingga tidak hilang saat di-refresh dan bisa dipantau tim.
            </p>
          </div>

          {authReady && user && (
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <div className="rounded-xl bg-white border-2 border-[#111111] shadow-[3px_3px_0px_#111111] px-4 py-2 text-sm font-bold text-[#111111]">
                {user.displayName || user.email}
              </div>
              <button
                type="button"
                onClick={handleSignOut}
                className="nb-btn inline-flex items-center gap-2 bg-white hover:bg-[#F3F4F6] text-[#111111] font-extrabold text-sm px-4 py-2.5 min-h-[44px] rounded-xl cursor-pointer whitespace-nowrap"
              >
                <LogOut className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
                <span>Keluar</span>
              </button>
            </div>
          )}
        </motion.div>

        {!authReady ? (
          <div className="mt-10 rounded-3xl bg-white border-[2.5px] border-[#111111] shadow-[6px_6px_0px_#111111] p-8 text-center font-bold text-[#1A1F1C]">
            Menyiapkan koneksi database...
          </div>
        ) : !user ? (
          <div className="mt-10 rounded-3xl bg-white border-[3px] border-[#111111] shadow-[7px_7px_0px_#111111] p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="max-w-xl text-center md:text-left">
              <h3 className="text-2xl font-extrabold tracking-tight text-[#111111]">
                Masuk dengan Google untuk menyimpan &amp; memantau data
              </h3>
              <p className="mt-2.5 text-base font-medium text-[#1A1F1C]/80">
                Pengguna biasa bisa mencatat dan mengelola jadwal kontennya sendiri tanpa hilang, sementara akun tim Kontenly dapat memantau semua data masuk secara real-time.
              </p>
              {authError && (
                <div className="mt-4 rounded-2xl bg-[#FFE17B]/45 border-2 border-[#111111] p-4 text-left space-y-2.5">
                  <p className="text-sm font-bold text-[#111111] leading-relaxed">{authError}</p>
                  {authErrorCode === 'auth/unauthorized-domain' && (
                    <a
                      href={`https://console.firebase.google.com/project/${FIREBASE_PROJECT_ID}/authentication/settings`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-extrabold underline text-[#111111]"
                    >
                      <span>Buka Firebase Auth Settings (Authorized domains)</span>
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {(authErrorCode === 'auth/popup-blocked' ||
                    authErrorCode === 'auth/cancelled-popup-request' ||
                    authErrorCode === 'auth/operation-not-supported-in-this-environment') && (
                    <button
                      type="button"
                      onClick={handleRedirectSignIn}
                      disabled={authLoading}
                      className="inline-flex items-center gap-2 rounded-xl bg-white border-2 border-[#111111] px-4 py-2 text-xs font-extrabold text-[#111111] hover:bg-gray-50 cursor-pointer"
                    >
                      <span>Coba Login Mode Redirect (Tanpa Popup)</span>
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="flex flex-col items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={authLoading}
                className="nb-btn inline-flex items-center justify-center gap-2.5 bg-[#FFE17B] hover:bg-[#ffd64f] text-[#111111] font-extrabold text-base px-7 py-4 min-h-[52px] rounded-2xl cursor-pointer whitespace-nowrap disabled:opacity-60"
              >
                <LogIn className="w-5 h-5 stroke-[2.4]" aria-hidden="true" />
                <span>{authLoading ? 'Menghubungkan...' : 'Masuk dengan Google'}</span>
              </button>
              <button
                type="button"
                onClick={handleRedirectSignIn}
                disabled={authLoading}
                className="text-xs font-bold text-[#1A1F1C]/75 hover:text-[#111111] underline cursor-pointer disabled:opacity-60"
              >
                Susah buka popup di HP? Coba mode redirect
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 space-y-8">
            {/* Admin Monitoring Banner */}
            {isAdmin && (
              <div className="rounded-2xl bg-[#1A1F1C] text-[#FFE17B] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-sm sm:text-base font-extrabold">
                  <ShieldCheck className="w-5 h-5 stroke-[2.4] shrink-0" aria-hidden="true" />
                  <span>Mode Pantau Tim Aktif — Menampilkan seluruh data masuk dari semua pengguna</span>
                </div>
                <span className="text-xs font-bold text-[#B8C5C0] tabular-nums">
                  {items.length} data tercatat
                </span>
              </div>
            )}

            {/* Live Overview Stats matching APK Dashboard */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
              <div className="rounded-2xl bg-[#B8C5C0] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] p-4">
                <p className="text-xs font-bold text-[#111111]/85">Total Konten</p>
                <p className="mt-1 text-3xl font-extrabold text-[#111111] tabular-nums">
                  {summary.total}
                </p>
              </div>
              <div className="rounded-2xl bg-[#1A1F1C] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] p-4">
                <p className="text-xs font-bold text-white/85">Published</p>
                <p className="mt-1 text-3xl font-extrabold text-[#FFE17B] tabular-nums">
                  {summary.published}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FFE17B] border-2 border-[#111111] shadow-[4px_4px_0px_#111111] p-4">
                <p className="text-xs font-bold text-[#111111]/85">In Progress</p>
                <p className="mt-1 text-3xl font-extrabold text-[#111111] tabular-nums">
                  {summary.inProgress}
                </p>
              </div>
              <div className="rounded-2xl bg-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] p-4">
                <p className="text-xs font-bold text-[#111111]/85">To Do</p>
                <p className="mt-1 text-3xl font-extrabold text-[#111111] tabular-nums">
                  {summary.todo}
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1 rounded-2xl bg-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] p-4">
                <p className="text-xs font-bold text-[#111111]/85">Total Views</p>
                <p className="mt-1 text-3xl font-extrabold text-[#111111] tabular-nums">
                  {summary.totalViews.toLocaleString('id-ID')}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Form: Add Content Entry */}
              <form
                onSubmit={handleCreateItem}
                className="lg:col-span-5 rounded-3xl bg-white border-[2.5px] border-[#111111] shadow-[6px_6px_0px_#111111] p-6 space-y-4"
              >
                <h3 className="text-xl font-extrabold tracking-tight text-[#111111]">
                  Tambah Jadwal &amp; Performa
                </h3>

                <div>
                  <label
                    htmlFor="kontenly-title"
                    className="block text-sm font-bold text-[#111111] mb-1.5"
                  >
                    Judul Konten
                  </label>
                  <input
                    id="kontenly-title"
                    type="text"
                    required
                    maxLength={120}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Contoh: Reels Behind the Scene Tim"
                    className="w-full rounded-xl border-2 border-[#111111] px-3.5 py-2.5 text-sm font-medium text-[#111111] bg-white focus:outline-none focus:ring-2 focus:ring-[#FFE17B]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="kontenly-platform"
                      className="block text-sm font-bold text-[#111111] mb-1.5"
                    >
                      Platform
                    </label>
                    <select
                      id="kontenly-platform"
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value as PlatformType)}
                      className="w-full rounded-xl border-2 border-[#111111] px-3 py-2.5 text-sm font-bold text-[#111111] bg-white"
                    >
                      <option value="Instagram">Instagram</option>
                      <option value="TikTok">TikTok</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="kontenly-status"
                      className="block text-sm font-bold text-[#111111] mb-1.5"
                    >
                      Status
                    </label>
                    <select
                      id="kontenly-status"
                      value={status}
                      onChange={(e) => setStatus(e.target.value as StatusType)}
                      className="w-full rounded-xl border-2 border-[#111111] px-3 py-2.5 text-sm font-bold text-[#111111] bg-white"
                    >
                      <option value="To Do">To Do</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Published">Published</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="kontenly-date"
                    className="block text-sm font-bold text-[#111111] mb-1.5"
                  >
                    Tanggal Tayang
                  </label>
                  <input
                    id="kontenly-date"
                    type="date"
                    required
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="w-full rounded-xl border-2 border-[#111111] px-3.5 py-2.5 text-sm font-bold text-[#111111] bg-white"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div>
                    <label htmlFor="kontenly-views" className="block text-xs font-bold text-[#111111] mb-1">
                      Views
                    </label>
                    <input
                      id="kontenly-views"
                      type="number"
                      min={0}
                      max={100000000}
                      value={views}
                      onChange={(e) => setViews(e.target.value)}
                      className="w-full rounded-xl border-2 border-[#111111] px-2.5 py-2 text-sm font-bold tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="kontenly-likes" className="block text-xs font-bold text-[#111111] mb-1">
                      Likes
                    </label>
                    <input
                      id="kontenly-likes"
                      type="number"
                      min={0}
                      max={100000000}
                      value={likes}
                      onChange={(e) => setLikes(e.target.value)}
                      className="w-full rounded-xl border-2 border-[#111111] px-2.5 py-2 text-sm font-bold tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="kontenly-comments" className="block text-xs font-bold text-[#111111] mb-1">
                      Komen
                    </label>
                    <input
                      id="kontenly-comments"
                      type="number"
                      min={0}
                      max={100000000}
                      value={comments}
                      onChange={(e) => setComments(e.target.value)}
                      className="w-full rounded-xl border-2 border-[#111111] px-2.5 py-2 text-sm font-bold tabular-nums"
                    />
                  </div>
                  <div>
                    <label htmlFor="kontenly-shares" className="block text-xs font-bold text-[#111111] mb-1">
                      Share
                    </label>
                    <input
                      id="kontenly-shares"
                      type="number"
                      min={0}
                      max={100000000}
                      value={shares}
                      onChange={(e) => setShares(e.target.value)}
                      className="w-full rounded-xl border-2 border-[#111111] px-2.5 py-2 text-sm font-bold tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="kontenly-notes"
                    className="block text-sm font-bold text-[#111111] mb-1.5"
                  >
                    Catatan Singkat
                  </label>
                  <input
                    id="kontenly-notes"
                    type="text"
                    maxLength={300}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Opsional: hook video atau caption"
                    className="w-full rounded-xl border-2 border-[#111111] px-3.5 py-2.5 text-sm font-medium text-[#111111] bg-white"
                  />
                </div>

                {formNotice && (
                  <p className="text-sm font-bold text-[#1A1F1C] bg-[#FFE17B]/60 border border-[#111111] rounded-xl px-3.5 py-2">
                    {formNotice}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="nb-btn w-full inline-flex items-center justify-center gap-2 bg-[#FFE17B] hover:bg-[#ffd64f] text-[#111111] font-extrabold text-base px-5 py-3.5 min-h-[48px] rounded-2xl cursor-pointer disabled:opacity-60"
                >
                  <Plus className="w-5 h-5 stroke-[2.5]" aria-hidden="true" />
                  <span>{submitting ? 'Menyimpan...' : 'Simpan ke Database'}</span>
                </button>
              </form>

              {/* Right Column: Live Synced Content List */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {(['Semua', 'To Do', 'In Progress', 'Published'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setStatusFilter(tab)}
                        className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs sm:text-sm font-extrabold border-2 border-[#111111] cursor-pointer whitespace-nowrap transition-all ${
                          statusFilter === tab
                            ? 'bg-[#FFE17B] text-[#111111] shadow-[3px_3px_0px_#111111]'
                            : 'bg-white text-[#111111] hover:bg-gray-50'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {dataLoading ? (
                  <div className="rounded-3xl bg-white border-2 border-[#111111] p-8 text-center font-bold text-[#1A1F1C]">
                    Memuat data dari Firestore...
                  </div>
                ) : filteredItems.length === 0 ? (
                  <div className="rounded-3xl bg-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] p-8 text-center">
                    <p className="text-lg font-extrabold text-[#111111]">
                      Belum ada data konten
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#1A1F1C]/80">
                      Isi formulir di sebelah kiri untuk menyimpan jadwal dan performa konten pertamamu ke database.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredItems.map((item) => (
                      <article
                        key={item.id}
                        className="rounded-2xl bg-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] p-5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#1A1F1C]/75">
                              <span>{item.platform}</span>
                              <span aria-hidden="true">·</span>
                              <span className="inline-flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                                {item.scheduledDate}
                              </span>
                              {isAdmin && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <span>Oleh: {item.authorName}</span>
                                </>
                              )}
                            </div>

                            <h4 className="mt-1.5 text-lg font-extrabold text-[#111111]">
                              {item.title}
                            </h4>
                            {item.notes && (
                              <p className="mt-1 text-sm font-medium text-[#1A1F1C]/80">
                                {item.notes}
                              </p>
                            )}
                          </div>

                          <button
                            type="button"
                            onClick={() => handleAdvanceStatus(item)}
                            title="Klik untuk ubah status"
                            className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border-2 border-[#111111] cursor-pointer whitespace-nowrap shrink-0 ${
                              item.status === 'Published'
                                ? 'bg-[#1A1F1C] text-[#FFE17B]'
                                : item.status === 'In Progress'
                                  ? 'bg-[#FFE17B] text-[#111111]'
                                  : 'bg-white text-[#111111]'
                            }`}
                          >
                            {item.status}
                          </button>
                        </div>

                        <div className="mt-4 pt-3 border-t border-[#111111]/15 flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-bold text-[#111111] tabular-nums">
                            <span className="inline-flex items-center gap-1">
                              <BarChart2 className="w-4 h-4" aria-hidden="true" />
                              {item.views.toLocaleString('id-ID')} views
                            </span>
                            <span>·</span>
                            <span>{item.likes.toLocaleString('id-ID')} likes</span>
                            <span>·</span>
                            <span>{item.comments.toLocaleString('id-ID')} komen</span>
                            <span>·</span>
                            <span>{item.shares.toLocaleString('id-ID')} share</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleQuickAddViews(item, 100)}
                              className="px-3 py-1.5 rounded-lg bg-[#B8C5C0]/60 hover:bg-[#B8C5C0] border border-[#111111] text-xs font-extrabold text-[#111111] cursor-pointer whitespace-nowrap"
                            >
                              +100 Views
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteItem(item.id)}
                              aria-label={`Hapus ${item.title}`}
                              className="p-2 rounded-lg border border-[#111111] text-red-700 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4 stroke-[2.2]" />
                            </button>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
