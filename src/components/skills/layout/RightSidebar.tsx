// src/components/skills/layout/RightSidebar.tsx

"use client";

/**
 * ==========================================================
 * RIGHT SIDEBAR
 * ==========================================================
 * VS Code Secondary Sidebar
 */

import {
  Award,
  Briefcase,
  Clock3,
  Database,
  Star,
  TrendingUp,
  Workflow,
} from "lucide-react";

import { useEditor } from "../hooks/useEditor";
import { getAdaptiveIconProps } from "../utils/iconColor";

export default function RightSidebar() {
  const { selectedSkill } = useEditor();

  if (!selectedSkill) return null;

  const iconProps = getAdaptiveIconProps(selectedSkill.color);

  return (
    <aside
      className="
        flex
        h-full
        w-[280px]
        xl:w-[330px]
        flex-col
        border-l
        border-[#E5E0D8]
        bg-[#FAF9F6]
        dark:border-[#FAF9F6]/10
        dark:bg-[#262624]
      "
    >
      {/* HEADER */}

      <div
        className="
          border-b
          border-[#E5E0D8]
          px-5
          py-4
          dark:border-[#FAF9F6]/10
        "
      >
        <p
          className="
            text-xs
            font-semibold
            uppercase
            tracking-widest
            text-[#827D75]
            dark:text-[#A39D94]
          "
        >
          Skill Details
        </p>

        <div className="mt-4 flex items-center gap-3">
          {/* MONOCHROMATIC TECH ICON */}

          <div
            className="
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-xl
              border
              border-[#E5E0D8]
              bg-[#FFFFFF]
              dark:border-[#FAF9F6]/12
              dark:bg-[#33312E]
            "
          >
            {(() => {
              const Icon = selectedSkill.icon;

              return (
                <Icon
                  size={30}
                  color={iconProps.color}
                  className={iconProps.className}
                />
              );
            })()}
          </div>

          <div className="min-w-0">
            <h2 className="truncate text-lg font-semibold text-[#262624] dark:text-[#FAF9F6]">
              {selectedSkill.name}
            </h2>

            <p className="truncate text-sm capitalize text-[#827D75] dark:text-[#A39D94]">
              {selectedSkill.category}
            </p>
          </div>
        </div>
      </div>

      {/* DESCRIPTION */}

      <section
        className="
          border-b
          border-[#E5E0D8]
          p-4
          xl:p-5
          dark:border-[#FAF9F6]/10
        "
      >
        <h3 className="mb-3 text-sm font-semibold text-[#262624] dark:text-[#FAF9F6]">
          Description
        </h3>

        <p className="text-sm leading-6 text-[#68635C] dark:text-[#A39D94] break-words">
          {selectedSkill.description}
        </p>
      </section>

      {/* METRICS */}

      <section
        className="
          border-b
          border-[#E5E0D8]
          p-4
          xl:p-5
          dark:border-[#FAF9F6]/10
        "
      >
        <h3 className="mb-4 text-sm font-semibold text-[#262624] dark:text-[#FAF9F6]">
          Performance
        </h3>

        <div className="space-y-4">
          <MetricBar
            title="Proficiency"
            value={selectedSkill.metrics.proficiency}
            barClass="bg-[#D97757]"
          />

          <MetricBar
            title="Confidence"
            value={selectedSkill.metrics.confidence}
            barClass="bg-[#262624] dark:bg-[#FAF9F6]"
          />

          <MetricBar
            title="Experience"
            value={selectedSkill.metrics.experience}
            barClass="bg-[#827D75] dark:bg-[#A39D94]"
          />

          <MetricBar
            title="Problem Solving"
            value={selectedSkill.metrics.problemSolving}
            barClass="bg-[#D97757]/80"
          />

          <MetricBar
            title="Real World Usage"
            value={selectedSkill.metrics.realWorldUsage}
            barClass="bg-[#68635C] dark:bg-[#D5CEC2]"
          />
        </div>
      </section>

      {/* QUICK STATS */}

      <section
        className="
          border-b
          border-[#E5E0D8]
          p-4
          xl:p-5
          dark:border-[#FAF9F6]/10
        "
      >
        <h3 className="mb-4 text-sm font-semibold text-[#262624] dark:text-[#FAF9F6]">
          Quick Stats
        </h3>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <StatCard
            icon={Clock3}
            label="Experience"
            value={`${selectedSkill.experience.years} yrs`}
          />

          <StatCard
            icon={Briefcase}
            label="Projects"
            value={String(selectedSkill.stats.projects ?? 0)}
          />

          <StatCard
            icon={Workflow}
            label="Repositories"
            value={String(selectedSkill.stats.repositories ?? 0)}
          />

          <StatCard
            icon={TrendingUp}
            label="Commits"
            value={String(selectedSkill.stats.commits ?? 0)}
          />

          <StatCard
            icon={Award}
            label="Level"
            value={selectedSkill.level}
          />

          <StatCard
            icon={Star}
            label="Status"
            value={selectedSkill.status}
          />
        </div>
      </section>

      {/* TECHNOLOGIES */}

      <section className="flex-1 overflow-y-auto p-4 xl:p-5">
        <h3 className="mb-4 text-sm font-semibold text-[#262624] dark:text-[#FAF9F6]">
          Technologies
        </h3>

        <div className="flex flex-wrap gap-2 overflow-hidden">
          {selectedSkill.technologies.map((tech) => (
            <span
              key={tech}
              className="
                max-w-full
                truncate
                rounded-lg
                border
                border-[#E5E0D8]
                bg-[#FFFFFF]
                px-3
                py-1.5
                text-xs
                font-medium
                text-[#262624]
                dark:border-[#FAF9F6]/12
                dark:bg-[#33312E]
                dark:text-[#FAF9F6]
              "
            >
              {tech}
            </span>
          ))}
        </div>

        {/* CONNECTIONS */}

        <h3 className="mb-4 mt-8 text-sm font-semibold text-[#262624] dark:text-[#FAF9F6]">
          Connected Skills
        </h3>

        <div className="space-y-2">
          {selectedSkill.connections.map((connection) => (
            <div
              key={connection.target}
              className="
                flex
                items-center
                justify-between
                rounded-lg
                border
                border-[#E5E0D8]
                bg-[#FFFFFF]
                px-3
                py-2
                dark:border-[#FAF9F6]/10
                dark:bg-[#33312E]
              "
            >
              <div className="flex items-center gap-2">
                <Database
                  size={14}
                  className="text-[#D97757]"
                />

                <span className="max-w-[120px] truncate text-sm text-[#262624] dark:text-[#FAF9F6]">
                  {connection.target}
                </span>
              </div>

              <span className="text-xs font-semibold text-[#D97757]">
                {connection.strength}%
              </span>
            </div>
          ))}
        </div>
      </section>
    </aside>
  );
}

/* ==========================================================
   METRIC BAR
========================================================== */

interface MetricBarProps {
  title: string;
  value: number;
  barClass: string;
}

function MetricBar({
  title,
  value,
  barClass,
}: MetricBarProps) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between text-xs">
        <span className="text-[#68635C] dark:text-[#A39D94]">
          {title}
        </span>

        <span className="font-medium text-[#262624] dark:text-[#FAF9F6]">
          {value}%
        </span>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-[#E5E0D8] dark:bg-[#33312E]">
        <div
          className={`h-full rounded-full transition-all duration-500 ${barClass}`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

/* ==========================================================
   STAT CARD
========================================================== */

interface StatCardProps {
  icon: React.ElementType;
  label: string;
  value: string;
}

function StatCard({
  icon: Icon,
  label,
  value,
}: StatCardProps) {
  return (
    <div
      className="
        rounded-xl
        border
        border-[#E5E0D8]
        bg-[#FFFFFF]
        p-3
        dark:border-[#FAF9F6]/10
        dark:bg-[#33312E]
      "
    >
      <div className="mb-2 flex items-center gap-2 text-[#D97757]">
        <Icon size={15} />
      </div>

      <p className="text-xs text-[#827D75] dark:text-[#A39D94]">
        {label}
      </p>

      <p className="mt-1 truncate text-sm font-semibold text-[#262624] dark:text-[#FAF9F6]">
        {value}
      </p>
    </div>
  );
}
