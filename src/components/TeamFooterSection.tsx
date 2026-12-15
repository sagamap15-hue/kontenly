import { Instagram, Mail, Users } from 'lucide-react';
import { TEAM_INFO } from '../data/kontenlyData';
import { KontenlyLogoMark } from './KontenlyLogoMark';

export function TeamFooterSection() {
  return (
    <footer className="bg-[#1A1F1C] text-white border-t-[3px] border-[#111111]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        {/* Top Row: Brand, Jelajahi, Kontak */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand & Tagline */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <KontenlyLogoMark />
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Kontenly
              </span>
            </div>
            <p className="text-base font-medium text-[#B8C5C0] max-w-sm">
              Smart Planning, Better Posting.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 border border-white/20 text-sm font-bold text-[#FFE17B]">
              <Users className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
              <span>Kelompok: {TEAM_INFO.groupName}</span>
            </div>
          </div>

          {/* Navigation Links (Jelajahi) */}
          <div className="md:col-span-3 space-y-3">
            <h2 className="text-base font-extrabold tracking-tight text-[#B8C5C0]">
              Jelajahi
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base font-medium text-white/90">
              <li>
                <a
                  href="#fitur"
                  className="hover:text-[#FFE17B] transition-colors inline-block py-0.5"
                >
                  Fitur
                </a>
              </li>
              <li>
                <a
                  href="#cara-kerja"
                  className="hover:text-[#FFE17B] transition-colors inline-block py-0.5"
                >
                  Cara kerja
                </a>
              </li>
              <li>
                <a
                  href="#pratinjau"
                  className="hover:text-[#FFE17B] transition-colors inline-block py-0.5"
                >
                  Tampilan aplikasi
                </a>
              </li>
              <li>
                <a
                  href="#workspace"
                  className="hover:text-[#FFE17B] transition-colors inline-block py-0.5"
                >
                  Workspace Cloud
                </a>
              </li>
            </ul>
          </div>

          {/* Kontak */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="text-base font-extrabold tracking-tight text-[#B8C5C0]">
              Kontak
            </h2>

            <div className="flex items-center gap-3">
              <a
                href={`mailto:${TEAM_INFO.email}`}
                aria-label={`Kirim email ke ${TEAM_INFO.email}`}
                className="w-11 h-11 rounded-xl border-2 border-white/40 bg-white/5 hover:bg-[#FFE17B] hover:text-[#111111] hover:border-[#FFE17B] flex items-center justify-center transition-colors"
              >
                <Mail className="w-5 h-5 stroke-[2]" />
              </a>
              <a
                href={TEAM_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Kunjungi Instagram ${TEAM_INFO.instagram}`}
                className="w-11 h-11 rounded-xl border-2 border-white/40 bg-white/5 hover:bg-[#FFE17B] hover:text-[#111111] hover:border-[#FFE17B] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-5 h-5 stroke-[2]" />
              </a>
            </div>

            <div className="space-y-1.5 text-sm sm:text-base font-medium text-white/90">
              <p>
                Email:{' '}
                <a
                  href={`mailto:${TEAM_INFO.email}`}
                  className="text-[#FFE17B] hover:underline font-semibold"
                >
                  {TEAM_INFO.email}
                </a>
              </p>
              <p>
                Instagram:{' '}
                <a
                  href={TEAM_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FFE17B] hover:underline font-semibold"
                >
                  {TEAM_INFO.instagram}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Team Members Grid */}
        <div className="py-10 border-b border-white/15">
          <h2 className="text-base font-extrabold tracking-tight text-[#B8C5C0] mb-5">
            Tim Pengembang · Kelompok {TEAM_INFO.groupName}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TEAM_INFO.members.map((member, index) => (
              <div
                key={member.name}
                className="rounded-2xl bg-white text-[#111111] border-2 border-[#111111] shadow-[4px_4px_0px_#FFE17B] p-4 flex items-start justify-between gap-3"
              >
                <div>
                  <p className="font-extrabold text-base text-[#111111] leading-snug">
                    {member.name}
                  </p>
                  <p className="text-sm font-semibold text-[#1A1F1C]/80 mt-1">{member.role}</p>
                </div>
                <span className="text-xs font-extrabold text-[#111111]/45 tabular-nums shrink-0">
                  0{index + 1}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Copyright & Course Line */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-sm font-medium text-[#B8C5C0]">{TEAM_INFO.footerNote} · 2026</p>
          <p className="text-xs font-semibold text-white/60">© 2026 Kontenly · Kelompok hihu</p>
        </div>
      </div>
    </footer>
  );
}
