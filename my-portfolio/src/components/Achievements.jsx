
import React from "react";

/* Reusable lightweight SVG icons */
function Icon({ name, className = "" }) {
  const icons = {
    trophy: (
      <>
        <path d="M8 21h8M12 17v4M7 4h10v7a5 5 0 0 1-10 0V4Z" />
        <path d="M7 6H3v2a4 4 0 0 0 4 4M17 6h4v2a4 4 0 0 1-4 4" />
      </>
    ),
    award: (
      <>
        <circle cx="12" cy="8" r="6" />
        <path d="m8 13-2 9 6-3 6 3-2-9" />
      </>
    ),
    education: (
      <>
        <path d="m2 10 10-5 10 5-10 5-10-5Z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5M22 10v6" />
      </>
    ),
    users: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 5v2" />
      </>
    ),
    code: (
      <>
        <path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16" />
      </>
    ),
    terminal: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="3" />
        <path d="m7 8 4 4-4 4M13 16h4" />
      </>
    ),
    github: (
      <>
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.5a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.4 7a4.4 4.4 0 0 0-.1-3.3S17.3 3.4 15 5a12.5 12.5 0 0 0-6 0C6.7 3.4 5.7 3.7 5.7 3.7A4.4 4.4 0 0 0 5.6 7a4.7 4.7 0 0 0-1.3 3.2c0 4.7 2.8 5.7 5.5 6a3 3 0 0 0-.8 2.3V22" />
      </>
    ),
    arrow: (
      <path d="m7 17 10-10M7 7h10v10" />
    ),
    activity: (
      <path d="M2 12h5l3-8 4 16 3-8h5" />
    ),
  };

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {icons[name] || icons.award}
    </svg>
  );
}

/* Automatically select an icon based on achievement */
function getAchievementStyle(item) {
  const text = `${item.title || ""} ${item.organization || ""}`
    .toLowerCase();

  if (/github|open source/.test(text)) {
    return {
      icon: "github",
      color: "text-gray-300",
      background: "bg-gray-500/10",
      border: "border-gray-500/20",
    };
  }

  if (/leetcode|problem.solv|dsa/.test(text)) {
    return {
      icon: "terminal",
      color: "text-amber-400",
      background: "bg-amber-500/10",
      border: "border-amber-500/20",
    };
  }

  if (/nptel|certificate|certification|course/.test(text)) {
    return {
      icon: "award",
      color: "text-blue-400",
      background: "bg-blue-500/10",
      border: "border-blue-500/20",
    };
  }

  if (/executive|mindbend|volunteer|coordinator/.test(text)) {
    return {
      icon: "users",
      color: "text-purple-400",
      background: "bg-purple-500/10",
      border: "border-purple-500/20",
    };
  }

  if (/coding|developer|hackathon|competition/.test(text)) {
    return {
      icon: "code",
      color: "text-emerald-400",
      background: "bg-emerald-500/10",
      border: "border-emerald-500/20",
    };
  }

  return {
    icon: "trophy",
    color: "text-blue-400",
    background: "bg-blue-500/10",
    border: "border-blue-500/20",
  };
}

function Achievements({
  achievementsData = [],
  educationData = [],
}) {
  return (
    <section
      id="achievements"
      className="py-16 sm:py-20 px-4 sm:px-8 bg-gray-950 text-white"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-100">
            Achievements & Involvement
            <span className="text-blue-400">.</span>
          </h2>

          <p className="mt-3 text-xs sm:text-sm font-mono text-gray-500">
            // milestones & where I learned
          </p>

          <div className="w-16 h-px mx-auto mt-5 bg-blue-500/60" />
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">

          {/* Achievements Panel */}
          <div className="lg:col-span-7 min-w-0">
            <div className="rounded-2xl border border-gray-800 bg-[#0d121e] overflow-hidden">

              {/* Panel Header */}
              <PanelHeader
                icon="trophy"
                title="Achievements"
                subtitle="Milestones & contributions"
                count={achievementsData.length}
                accent="blue"
              />

              {/* Achievement Rows */}
              <div className="divide-y divide-gray-800/80">
                {achievementsData.map((item, index) => (
                  <AchievementCard
                    key={item.id ?? index}
                    item={item}
                    index={index}
                  />
                ))}

                {achievementsData.length === 0 && (
                  <p className="p-5 text-sm text-gray-500">
                    No achievements added yet.
                  </p>
                )}
              </div>

              {/* Panel Footer */}
              <div className="flex items-center justify-between gap-3 px-5 py-3 border-t border-gray-800 bg-gray-950/30">
                <span className="text-[10px] font-mono text-gray-500">
                  $ ls ./achievements
                </span>

                <span className="flex items-center gap-1.5 text-[10px] font-mono text-gray-500">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Always learning
                </span>
              </div>
            </div>
          </div>

          {/* Education Column */}
          <div className="lg:col-span-5 min-w-0 space-y-5">

            {/* Education Panel */}
            <div className="rounded-2xl border border-gray-800 bg-[#0d121e] overflow-hidden">

              <PanelHeader
                icon="education"
                title="Education"
                subtitle="Academic journey"
                count={educationData.length}
                accent="purple"
              />

              {/* Education Timeline */}
              <div className="p-5 sm:p-6">
                {educationData.map((item, index) => (
                  <EducationItem
                    key={item.id ?? index}
                    item={item}
                    isLast={index === educationData.length - 1}
                  />
                ))}

                {educationData.length === 0 && (
                  <p className="text-sm text-gray-500">
                    No education details added yet.
                  </p>
                )}
              </div>

              <div className="px-5 py-3 border-t border-gray-800 bg-gray-950/30">
                <span className="text-[10px] font-mono text-gray-500">
                  $ cat ./education
                </span>
              </div>
            </div>

            {/* Compact Overview Panel */}
            <div className="rounded-2xl border border-gray-800 bg-[#0d121e] p-4 sm:p-5">

              <div className="flex items-center gap-2 mb-4">
                <Icon
                  name="activity"
                  className="w-4 h-4 text-blue-400"
                />

                <h3 className="text-[10px] uppercase tracking-widest font-mono text-gray-400">
                  At a glance
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3">

                <div className="rounded-xl border border-gray-800 bg-gray-950/50 p-3 sm:p-4">
                  <p className="text-2xl sm:text-3xl font-bold tracking-tight text-blue-400">
                    {String(achievementsData.length).padStart(2, "0")}
                  </p>

                  <p className="mt-1 text-[11px] text-gray-500">
                    Achievements
                  </p>
                </div>

                <div className="rounded-xl border border-gray-800 bg-gray-950/50 p-3 sm:p-4">
                  <p className="text-2xl sm:text-3xl font-bold tracking-tight text-purple-400">
                    {String(educationData.length).padStart(2, "0")}
                  </p>

                  <p className="mt-1 text-[11px] text-gray-500">
                    Education entries
                  </p>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Section Footer */}
        <div className="flex items-center justify-center gap-3 mt-10">
          <div className="w-12 h-px bg-gray-800" />

          <span className="text-[11px] font-mono text-gray-500">
            Learning. Building. Growing.
          </span>

          <div className="w-12 h-px bg-gray-800" />
        </div>

      </div>
    </section>
  );
}

/* Reusable Panel Header */
function PanelHeader({
  icon,
  title,
  subtitle,
  count,
  accent,
}) {
  const isPurple = accent === "purple";

  return (
    <div className="flex items-center gap-3 px-4 sm:px-5 py-4 border-b border-gray-800">

      <div
        className={`w-10 h-10 shrink-0 flex items-center justify-center rounded-xl border ${
          isPurple
            ? "bg-purple-500/10 border-purple-500/20 text-purple-400"
            : "bg-blue-500/10 border-blue-500/20 text-blue-400"
        }`}
      >
        <Icon name={icon} />
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="text-sm sm:text-base font-semibold text-gray-100">
          {title}
        </h3>

        <p className="text-[11px] text-gray-500 mt-0.5">
          {subtitle}
        </p>
      </div>

      <span className="font-mono text-xs text-gray-500">
        {String(count).padStart(2, "0")}
      </span>
    </div>
  );
}

/* Compact Achievement Row */
function AchievementCard({ item, index }) {
  const style = getAchievementStyle(item);

  return (
    <article
      className="
        group relative
        px-4 sm:px-5 py-4
        hover:bg-white/[0.025]
        transition-colors duration-200
      "
    >
      <div className="flex items-start gap-3 sm:gap-4">

        {/* Achievement Icon */}
        <div
          className={`
            w-10 h-10 shrink-0
            flex items-center justify-center
            rounded-xl border
            ${style.background}
            ${style.border}
            ${style.color}
          `}
        >
          <Icon name={style.icon} />
        </div>

        {/* Achievement Content */}
        <div className="flex-1 min-w-0">

          <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">

            <h4 className="text-sm sm:text-[15px] font-semibold text-gray-100 leading-snug group-hover:text-blue-300 transition-colors">
              {item.title}
            </h4>

            {item.year && (
              <span className="shrink-0 px-2 py-0.5 rounded-md border border-gray-800 bg-gray-950/50 text-[10px] font-mono text-gray-400">
                {item.year}
              </span>
            )}
          </div>

          {item.organization && (
            <p className="text-[11px] sm:text-xs font-medium text-blue-400 mt-1">
              {item.organization}
            </p>
          )}

          {item.description && (
            <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed mt-2">
              {item.description}
            </p>
          )}

          {/* Optional certificate or achievement link */}
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 mt-2 text-[11px] text-blue-400 hover:text-blue-300"
            >
              View achievement
              <Icon name="arrow" className="w-3 h-3" />
            </a>
          )}
        </div>

        {/* Row Number */}
        <span className="hidden sm:block shrink-0 text-[10px] font-mono text-gray-600 mt-1">
          {String(index + 1).padStart(2, "0")}
        </span>

      </div>
    </article>
  );
}

/* Refined Education Timeline */
function EducationItem({ item, isLast }) {
  return (
    <article
      className={`relative pl-7 ${
        isLast ? "" : "pb-7"
      }`}
    >
      {/* Timeline Connector */}
      {!isLast && (
        <div className="absolute left-[6px] top-3 bottom-0 w-px bg-gray-700" />
      )}

      {/* Timeline Node */}
      <div className="absolute left-0 top-1 w-[13px] h-[13px] rounded-full border border-blue-400/70 bg-[#0d121e] flex items-center justify-center">
        <span className="w-[5px] h-[5px] rounded-full bg-blue-400" />
      </div>

      {/* Year */}
      {item.year && (
        <span className="inline-block text-[11px] font-mono text-purple-400 mb-2">
          {item.year}
        </span>
      )}

      {/* Degree */}
      <h4 className="text-sm sm:text-base font-semibold text-gray-100 leading-snug">
        {item.degree}
      </h4>

      {/* Institution */}
      <p className="text-xs sm:text-[13px] text-blue-400 mt-1.5 font-medium">
        {item.institution}
      </p>

      {/* Description */}
      {item.description && (
        <p className="text-xs sm:text-[13px] text-gray-400 leading-relaxed mt-2">
          {item.description}
        </p>
      )}

      {/* Optional CGPA */}
      {item.cgpa != null && (
        <div className="inline-flex items-center gap-2 mt-3 px-2.5 py-1 rounded-md border border-blue-500/15 bg-blue-500/5">
          <span className="text-[10px] text-gray-500 font-mono">
            CGPA
          </span>

          <span className="text-xs font-semibold text-blue-300">
            {item.cgpa}
          </span>
        </div>
      )}
    </article>
  );
}

export default Achievements;
