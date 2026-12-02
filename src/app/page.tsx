import Image from "next/image";
import {
  Award,
  BookOpen,
  CalendarDays,
  ClipboardList,
  Handshake,
  Heart,
  MapPin,
  Mic,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import CountdownTimer from "@/components/CountdownTimer";
import ResearchDirectory from "@/components/ResearchDirectory";
import {
  EVENT_INFO,
  KEYNOTE_SPEAKER,
  PANEL_MEMBERS,
  PROGRAM_SCHEDULE,
  RESEARCH_LIST,
  SDRIC_LEADERSHIP,
  SDRIC_MEMBERS,
  SDRIC_ROLES_AND_FUNCTIONS,
} from "@/data/congressData";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fffbfa] text-stone-900">
      {/* Top Navigation */}
      <header className="sticky top-0 z-40 border-b border-red-100 bg-white/95 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#overview" className="flex items-center gap-3 min-w-0">
            <div className="flex items-center shrink-0">
              <Image
                src="/images/toledocity.png"
                alt="DepEd Toledo City Seal"
                width={36}
                height={36}
                className="rounded-full ring-2 ring-white bg-white"
              />
            </div>
            <div className="truncate">
              <p className="text-xs font-bold uppercase tracking-wider text-red-700 leading-none">
                DepEd Toledo City
              </p>
              <p className="text-sm font-extrabold text-stone-900 truncate mt-0.5">
                Research Congress 2026
              </p>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-stone-700">
            <a href="#keynote" className="hover:text-red-700 transition-colors">
              Keynote
            </a>
            <a href="#research" className="hover:text-red-700 transition-colors">
              Research
            </a>
            <a href="#panel" className="hover:text-red-700 transition-colors">
              Board of Judges
            </a>
            <a href="#program" className="hover:text-red-700 transition-colors">
              Program Matrix
            </a>
            <a href="#sdric" className="hover:text-red-700 transition-colors">
              SDRIC
            </a>
            <a href="#pru" className="hover:text-red-700 transition-colors">
              PRU
            </a>
          </nav>

          <a
            href="#research"
            className="shrink-0 rounded-xl bg-red-700 hover:bg-red-800 text-white text-xs sm:text-sm font-bold px-4 py-2 transition-colors shadow-sm"
          >
            View Entries
          </a>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="overview"
          className="relative overflow-hidden bg-gradient-to-br from-red-950 via-red-800 to-rose-700 text-white"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, #fda4af 0%, transparent 45%), radial-gradient(circle at 85% 75%, #fbbf24 0%, transparent 40%)",
            }}
          />

          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-red-300/35 bg-red-900/50 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-red-100">
                  <Handshake className="w-4 h-4 text-amber-300" />
                  <span>DepEd Schools Division of Toledo City</span>
                </div>

                <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-white">
                  {EVENT_INFO.title}
                </h1>

                <p className="text-base sm:text-lg text-red-100/95 max-w-2xl leading-relaxed">
                  {EVENT_INFO.tagline}
                </p>

                <div className="flex flex-wrap gap-3 text-sm">
                  <div className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/15 px-3.5 py-2 font-medium">
                    <CalendarDays className="w-4 h-4 text-amber-300" />
                    <span>
                      {EVENT_INFO.dayOfWeek}, {EVENT_INFO.dateDisplay}
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-xl bg-white/10 border border-white/15 px-3.5 py-2 font-medium">
                    <MapPin className="w-4 h-4 text-amber-300" />
                    <span>{EVENT_INFO.location}</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <CountdownTimer targetDate={EVENT_INFO.isoTargetDate} />

                <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl bg-white/10 border border-white/15 p-3">
                    <p className="text-xl sm:text-2xl font-extrabold text-white">
                      {RESEARCH_LIST.length}
                    </p>
                    <p className="text-[11px] uppercase tracking-wider text-red-100 font-semibold">
                      Research Papers
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/10 border border-white/15 p-3">
                    <p className="text-xl sm:text-2xl font-extrabold text-white">
                      {PANEL_MEMBERS.length}
                    </p>
                    <p className="text-[11px] uppercase tracking-wider text-red-100 font-semibold">
                      Judges
                    </p>
                  </div>
                  <div className="rounded-xl bg-white/10 border border-white/15 p-3">
                    <p className="text-xl sm:text-2xl font-extrabold text-white">
                      {PROGRAM_SCHEDULE.length}
                    </p>
                    <p className="text-[11px] uppercase tracking-wider text-red-100 font-semibold">
                      Sessions
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Keynote Speaker Spotlight Section */}
        <section id="keynote" className="bg-red-50/70 border-b border-red-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-700 mb-2">
                <Mic className="w-4 h-4" />
                <span>Keynote Address • {KEYNOTE_SPEAKER.sessionTime}</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                Keynote Speaker
              </h2>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-red-200 bg-gradient-to-br from-red-900 via-red-800 to-rose-700 text-white p-6 sm:p-10 shadow-xl">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 90% 20%, #fbbf24 0%, transparent 45%)",
                }}
              />
              <div className="relative flex flex-col md:flex-row items-center gap-6 sm:gap-8">
                <Image
                  src={KEYNOTE_SPEAKER.image}
                  alt={KEYNOTE_SPEAKER.name}
                  width={144}
                  height={144}
                  className="w-28 h-28 sm:w-36 sm:h-36 rounded-3xl object-cover border-2 border-amber-300/80 bg-white shrink-0 shadow-lg"
                />
                <div className="flex-1 text-center md:text-left">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 border border-amber-300/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-200">
                    Keynote Speaker
                  </span>
                  <h3 className="mt-3 font-serif text-2xl sm:text-4xl font-bold text-white tracking-tight">
                    {KEYNOTE_SPEAKER.name}
                  </h3>
                  <p className="mt-1.5 text-base sm:text-lg font-semibold text-red-100">
                    {KEYNOTE_SPEAKER.title}, {KEYNOTE_SPEAKER.affiliation}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Research List Section */}
        <section id="research" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-700 mb-2">
              <BookOpen className="w-4 h-4" />
              <span>Presentation Proper (10:00 AM – 2:30 PM)</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
              List of Action Research Presentations
            </h2>
            <p className="mt-2 text-sm sm:text-base text-stone-600 max-w-2xl">
              Explore all 14 featured action research studies, researchers, schools/offices,
              time slots, and assigned reactors.
            </p>
          </div>

          <ResearchDirectory items={RESEARCH_LIST} />
        </section>

        {/* Panel of Evaluators / Board of Judges Section */}
        <section id="panel" className="bg-red-50/70 border-y border-red-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-700 mb-2">
                <UserCheck className="w-4 h-4" />
                <span>Peer Review &amp; Adjudication</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                Board of Judges
              </h2>
              <p className="mt-2 text-sm sm:text-base text-stone-600 max-w-2xl">
                Official evaluation panel for the 2026 Division Research Management Congress.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {PANEL_MEMBERS.map((member) => (
                <div
                  key={member.id}
                  className="rounded-2xl border border-red-100 bg-white p-5 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <Image
                        src={member.image}
                        alt={member.assignee}
                        width={64}
                        height={64}
                        className="w-16 h-16 rounded-2xl object-cover border border-red-200 bg-red-50"
                      />
                      <div className="w-9 h-9 rounded-xl bg-red-100 text-red-700 flex items-center justify-center shrink-0">
                        <Award className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-base font-bold text-stone-900 leading-snug">
                      {member.assignee}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-red-700">{member.unit}</p>
                    <p className="mt-2 text-xs text-stone-600 leading-relaxed">
                      {member.focusArea}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-red-50">
                    <span className="inline-flex items-center rounded-md bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-700">
                      {member.role}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Program Matrix Section */}
        <section id="program" className="bg-red-950 text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-amber-300 mb-2">
                  December 7, 2026 • {EVENT_INFO.location}
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold">
                  Congress Program Matrix
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-xl bg-red-900/60 border border-red-800 px-3.5 py-2 text-xs font-semibold text-red-100">
                <Mic className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Emcee: {EVENT_INFO.emcee}</span>
              </div>
            </div>

            <div className="space-y-3">
              {PROGRAM_SCHEDULE.map((slot) => (
                <div
                  key={`${slot.time}-${slot.title}`}
                  className="rounded-2xl border border-red-800/80 bg-red-900/40 p-4 sm:p-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6">
                    <div className="sm:w-48 shrink-0">
                      <p className="text-sm font-bold text-amber-300 tabular-nums">
                        {slot.time}
                      </p>
                      <span className="inline-block mt-1 rounded-full bg-red-950/80 border border-red-700/60 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-red-200">
                        {slot.phase}
                      </span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-bold text-white">{slot.title}</h3>
                      {slot.facilitator ? (
                        <p className="text-sm text-amber-200/95 font-medium mt-0.5">
                          {slot.facilitator}
                        </p>
                      ) : null}
                      {slot.details ? (
                        <p className="text-sm text-red-100/90 mt-1">{slot.details}</p>
                      ) : null}

                      {slot.subItems && slot.subItems.length > 0 ? (
                        <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-2">
                          {slot.subItems.map((sub) => (
                            <div
                              key={sub.activity}
                              className="rounded-xl bg-red-950/60 border border-red-800/60 px-3 py-2 text-xs"
                            >
                              <p className="font-semibold text-white">{sub.activity}</p>
                              <p className="text-red-200/90 mt-0.5">{sub.facilitator}</p>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Schools Division Research and Innovation Committee (SDRIC) Section */}
        <section id="sdric" className="bg-red-50/70 border-t border-red-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-16">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-700 mb-2">
                <ShieldCheck className="w-4 h-4" />
                <span>Governance &amp; Oversight</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                Schools Division Research and Innovation Committee
              </h2>
              <p className="mt-2 text-sm sm:text-base text-stone-600 max-w-2xl">
                Division leadership, secretariat, technical assistants, and education program
                supervisors guiding research and innovation in DepEd Toledo City.
              </p>
            </div>

            {/* SDRIC Leadership */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
              {SDRIC_LEADERSHIP.map((leader) => (
                <div
                  key={leader.id}
                  className="rounded-2xl border border-red-200 bg-white p-5 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <Image
                      src={leader.image}
                      alt={leader.name}
                      width={64}
                      height={64}
                      className="w-16 h-16 rounded-2xl object-cover border border-red-200 bg-red-50 mb-4"
                    />
                    <h3 className="text-base font-bold text-stone-900 leading-snug">
                      {leader.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-stone-600">
                      {leader.position}
                    </p>
                  </div>
                  {leader.committeeRole ? (
                    <div className="mt-3 pt-3 border-t border-red-50">
                      <span className="inline-flex items-center rounded-md bg-red-50 border border-red-200 px-2.5 py-1 text-xs font-bold text-red-800">
                        {leader.committeeRole}
                      </span>
                    </div>
                  ) : null}
                </div>
              ))}
            </div>

            {/* SDRIC Members */}
            <div className="mb-10">
              <h3 className="text-sm font-bold uppercase tracking-widest text-red-800 mb-4">
                Committee Members
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {SDRIC_MEMBERS.map((member) => (
                  <div
                    key={member.id}
                    className="rounded-2xl border border-red-100 bg-white p-4 shadow-sm flex items-center gap-4"
                  >
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={56}
                      height={56}
                      className="w-14 h-14 rounded-xl object-cover border border-red-200 bg-red-50 shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-stone-900 leading-snug">
                        {member.name}
                      </h4>
                      <p className="text-xs text-stone-600 mt-0.5">{member.position}</p>
                      {member.committeeRole ? (
                        <span className="inline-block mt-1.5 rounded-md bg-red-50 border border-red-200 px-2 py-0.5 text-[11px] font-semibold text-red-800">
                          {member.committeeRole}
                        </span>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Roles and Functions of the SDRIC */}
            <div className="rounded-3xl border border-red-200 bg-white p-6 sm:p-8 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-red-700 mb-2">
                <ClipboardList className="w-4 h-4" />
                <span>Mandate</span>
              </div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 mb-4">
                Roles and Functions of the SDRIC
              </h3>
              <ol className="space-y-2.5 text-sm text-stone-700 list-decimal list-inside leading-relaxed">
                {SDRIC_ROLES_AND_FUNCTIONS.map((role, index) => (
                  <li key={index} className="pl-1">
                    {role}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* PRU Program Attribution Section */}
        <section id="pru" className="bg-white border-t border-red-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-14">
            <div className="rounded-3xl border border-red-100 bg-gradient-to-br from-red-50/80 via-white to-rose-50/60 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-center gap-6 sm:gap-8">
              <div className="shrink-0 rounded-2xl border border-red-200 bg-white p-3 shadow-sm">
                <Image
                  src="/images/pru-logo.png"
                  alt="Planning and Research Unit (PRU) — SDO Toledo City - SGOD"
                  width={128}
                  height={128}
                  className="w-24 h-24 sm:w-32 sm:h-32 object-contain rounded-xl"
                />
              </div>
              <div className="text-center md:text-left">
                <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-red-800">
                  Planning and Research Unit (PRU)
                </span>
                <h2 className="mt-2.5 font-serif text-xl sm:text-2xl font-bold text-stone-900">
                  A Program Under the Planning and Research Unit — SDO Toledo City (SGOD)
                </h2>
                <p className="mt-2 text-sm sm:text-base text-stone-600 max-w-2xl leading-relaxed">
                  The Division Management Research Congress 2026 is a flagship
                  program under the Planning and Research Unit (PRU) of the School Governance
                  and Operations Division (SGOD), advancing data-driven decisions and research
                  innovation across the division.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-red-100 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Image
              src="/images/toledocity.png"
              alt="DepEd Toledo City Seal"
              width={32}
              height={32}
            />
            <div className="text-xs text-stone-600">
              <p className="font-bold text-stone-900">{EVENT_INFO.title}</p>
            </div>
          </div>
          <div className="text-xs font-medium text-stone-500 flex flex-col sm:items-end gap-1">
            <p>© 2026 DepEd Schools Division of Toledo City Research Congress 2026. All rights reserved.</p>
            <p className="inline-flex items-center gap-1">
              <span>crafted with</span>
              <Heart className="w-3.5 h-3.5 text-red-600 fill-red-600" aria-hidden="true" />
              <span>by</span>
              <a
                href="https://gurlah.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-red-700 hover:text-red-800 underline underline-offset-2"
              >
                gurlah
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
