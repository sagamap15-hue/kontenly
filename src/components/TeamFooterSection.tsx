import { Mail, Users } from 'lucide-react';
import { TEAM_INFO } from '../data/kontenlyData';

export function TeamFooterSection() {
  return (
    <footer className="bg-[#B8C5C0]/35 border-t-[2.5px] border-[#111111]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Group & Contact Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-8 h-8 rounded-lg bg-[#FFE17B] border-2 border-[#111111] shadow-[2px_2px_0px_#111111] flex items-center justify-center font-extrabold text-base text-[#111111]">
                K
              </span>
              <span className="text-xl font-extrabold tracking-tight text-[#111111]">
                Kontenly
              </span>
            </div>

            <div className="nb-card rounded-2xl bg-white p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#111111]">
                <Users className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
                <span>Kelompok: {TEAM_INFO.groupName}</span>
              </div>
              <div className="flex items-center gap-2 text-sm font-semibold text-[#1A1F1C]/85">
                <Mail className="w-4 h-4 stroke-[2.2]" aria-hidden="true" />
                <span>Kontak: {TEAM_INFO.contact}</span>
              </div>
            </div>
          </div>

          {/* Members Grid */}
          <div className="lg:col-span-8">
            <h2 className="text-lg font-extrabold tracking-tight text-[#111111] mb-4">
              Tim Pengembang
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {TEAM_INFO.members.map((member, index) => (
                <div
                  key={member.name}
                  className="rounded-2xl bg-white border-2 border-[#111111] shadow-[4px_4px_0px_#111111] p-4 flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="font-extrabold text-base text-[#111111] leading-snug">
                      {member.name}
                    </p>
                    <p className="text-sm font-medium text-[#1A1F1C]/80 mt-1">{member.role}</p>
                  </div>
                  <span className="text-xs font-extrabold text-[#111111]/45 tabular-nums shrink-0">
                    0{index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t-2 border-[#111111]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-sm font-bold text-[#111111]">{TEAM_INFO.footerNote}</p>
          <p className="text-xs font-semibold text-[#1A1F1C]/70">© 2026 Kontenly</p>
        </div>
      </div>
    </footer>
  );
}
