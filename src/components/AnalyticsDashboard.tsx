import { useState, useEffect } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  RadialLinearScale,
} from "chart.js";
import { Bar, Doughnut, Line, PolarArea } from "react-chartjs-2";
import type { Analytics } from "../types";
import * as api from "../api";
import { NotesIcon, PinIcon, RulerIcon, TextIcon, BellIcon, ClockIcon, TagIcon } from "./Icons";
import type { ReactNode } from "react";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  LineElement,
  PointElement,
  RadialLinearScale,
  Title,
  Tooltip,
  Legend,
  Filler
);

const TAG_CHART_COLORS = [
  "#ff6b21", "#f59e0b", "#06b6d4", "#8b5cf6", "#ec4899",
  "#10b981", "#3b82f6", "#ef4444", "#14b8a6", "#f97316",
];

export default function AnalyticsDashboard() {
  const [data, setData] = useState<Analytics | null>(null);

  useEffect(() => {
    api.fetchAnalytics().then(setData).catch(console.error);
  }, []);

  if (!data) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-[#ff6b21] border-t-transparent rounded-full animate-spin" />
          <span className="text-sm text-slate-400 font-medium">Loading analytics...</span>
        </div>
      </div>
    );
  }

  const tagEntries = Object.entries(data.tagCounts).sort((a, b) => b[1] - a[1]);
  const dayEntries = Object.entries(data.notesPerDay);

  const isDark = document.documentElement.classList.contains("dark");
  const gridColor = isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)";
  const textColor = isDark ? "#94a3b8" : "#64748b";

  const tooltipStyle = {
    backgroundColor: isDark ? "#1e293b" : "#ffffff",
    titleColor: isDark ? "#e2e8f0" : "#1e293b",
    bodyColor: isDark ? "#cbd5e1" : "#475569",
    borderColor: isDark ? "#334155" : "#e2e8f0",
    borderWidth: 1,
    cornerRadius: 10,
    padding: 12,
    titleFont: { weight: 600 as const, size: 13 },
    bodyFont: { size: 12 },
    boxPadding: 4,
  };

  // --- Area chart: Notes per day ---
  const areaData = {
    labels: dayEntries.map(([date]) =>
      new Date(date + "T00:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
    ),
    datasets: [
      {
        label: "Notes Created",
        data: dayEntries.map(([, count]) => count),
        borderColor: "#ff6b21",
        backgroundColor: isDark
          ? "rgba(255,107,33,0.15)"
          : "rgba(255,107,33,0.10)",
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#ff6b21",
        pointBorderColor: isDark ? "#1e293b" : "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 5,
        pointHoverRadius: 8,
        pointHoverBackgroundColor: "#ff6b21",
        borderWidth: 2.5,
      },
    ],
  };
  const areaOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: tooltipStyle },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { color: textColor, stepSize: 1, font: { weight: 500 as const, size: 11 } },
        grid: { color: gridColor },
        border: { display: false },
      },
      x: {
        ticks: { color: textColor, font: { weight: 500 as const, size: 11 } },
        grid: { display: false },
        border: { display: false },
      },
    },
  };

  // --- Doughnut chart: Tags ---
  const doughnutData = {
    labels: tagEntries.map(([tag]) => tag),
    datasets: [
      {
        data: tagEntries.map(([, count]) => count),
        backgroundColor: tagEntries.map((_, i) => TAG_CHART_COLORS[i % TAG_CHART_COLORS.length]),
        hoverBackgroundColor: tagEntries.map((_, i) => TAG_CHART_COLORS[i % TAG_CHART_COLORS.length]),
        borderWidth: 3,
        borderColor: isDark ? "#1e293b" : "#ffffff",
        hoverOffset: 10,
      },
    ],
  };
  const doughnutOptions = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "65%",
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          color: textColor,
          padding: 16,
          usePointStyle: true,
          pointStyleWidth: 10,
          font: { size: 12, weight: 500 as const },
        },
      },
      tooltip: tooltipStyle,
    },
  };

  // --- Bar chart: Tags count (horizontal) ---
  const barData = {
    labels: tagEntries.map(([tag]) => tag),
    datasets: [
      {
        label: "Notes",
        data: tagEntries.map(([, count]) => count),
        backgroundColor: tagEntries.map((_, i) => {
          const color = TAG_CHART_COLORS[i % TAG_CHART_COLORS.length];
          return color + "CC";
        }),
        hoverBackgroundColor: tagEntries.map((_, i) => TAG_CHART_COLORS[i % TAG_CHART_COLORS.length]),
        borderRadius: 6,
        borderSkipped: false as const,
        maxBarThickness: 32,
      },
    ],
  };
  const barOptions = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: "y" as const,
    plugins: { legend: { display: false }, tooltip: tooltipStyle },
    scales: {
      x: {
        beginAtZero: true,
        ticks: { color: textColor, stepSize: 1, font: { weight: 500 as const, size: 11 } },
        grid: { color: gridColor },
        border: { display: false },
      },
      y: {
        ticks: { color: textColor, font: { weight: 500 as const, size: 12 } },
        grid: { display: false },
        border: { display: false },
      },
    },
  };

  // --- Line chart: Cumulative notes per day ---
  let cumulative = 0;
  const cumulativeData = dayEntries.map(([, count]) => {
    cumulative += count;
    return cumulative;
  });
  const lineData = {
    labels: dayEntries.map(([date]) =>
      new Date(date + "T00:00:00").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
    ),
    datasets: [
      {
        label: "Cumulative Notes",
        data: cumulativeData,
        borderColor: "#f59e0b",
        backgroundColor: isDark ? "rgba(245,158,11,0.10)" : "rgba(245,158,11,0.08)",
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "#f59e0b",
        pointBorderColor: isDark ? "#1e293b" : "#ffffff",
        pointBorderWidth: 2,
        pointRadius: 4,
        pointHoverRadius: 7,
        borderWidth: 2.5,
      },
    ],
  };
  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: tooltipStyle },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { color: textColor, stepSize: 1, font: { weight: 500 as const, size: 11 } },
        grid: { color: gridColor },
        border: { display: false },
      },
      x: {
        ticks: { color: textColor, font: { weight: 500 as const, size: 11 } },
        grid: { display: false },
        border: { display: false },
      },
    },
  };

  // Max tag count for progress bars
  const maxTagCount = tagEntries.length > 0 ? tagEntries[0][1] : 1;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-[#ff6b21] to-[#e55a10] rounded-xl flex items-center justify-center shadow-lg shadow-orange-200/50 dark:shadow-orange-900/30">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Analytics Dashboard</h2>
          <p className="text-xs text-slate-400 dark:text-slate-500">Overview of your notes activity</p>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Notes"
          value={data.totalNotes}
          icon={<NotesIcon size={20} />}
          gradient="from-[#ff6b21] to-[#ff8b51]"
          weekChange={data.notesThisWeek}
          monthChange={data.notesThisMonth}
        />
        <StatCard
          label="Pinned Notes"
          value={data.pinnedNotes}
          icon={<PinIcon size={20} />}
          gradient="from-violet-500 to-purple-400"
          weekChange={data.pinnedThisWeek}
          monthChange={data.pinnedThisMonth}
        />
        <StatCard
          label="Avg Length"
          value={data.avgLength}
          icon={<RulerIcon size={20} />}
          gradient="from-amber-500 to-yellow-400"
          weekChange={data.avgLengthWeek}
          monthChange={data.avgLengthMonth}
          suffix=" chars"
        />
        <StatCard
          label="Total Chars"
          value={data.totalChars.toLocaleString()}
          icon={<TextIcon size={20} />}
          gradient="from-cyan-500 to-teal-400"
        />
      </div>

      {/* Charts row 1: Activity + Tags Doughnut */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Area chart - spans 2 cols */}
        <ChartCard title="Notes Activity" subtitle="Last 7 days" className="lg:col-span-2">
          <div className="h-72">
            <Line data={areaData} options={areaOptions} />
          </div>
        </ChartCard>

        {/* Doughnut chart */}
        {tagEntries.length > 0 && (
          <ChartCard title="Tags Overview" subtitle={`${tagEntries.length} tags used`}>
            <div className="h-72">
              <Doughnut data={doughnutData} options={doughnutOptions} />
            </div>
          </ChartCard>
        )}
      </div>

      {/* Charts row 2: Horizontal bar + Cumulative trend */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Horizontal bar chart tags */}
        {tagEntries.length > 0 && (
          <ChartCard title="Tags Breakdown" subtitle="Notes per tag">
            <div className="h-72">
              <Bar data={barData} options={barOptions} />
            </div>
          </ChartCard>
        )}

        {/* Cumulative line chart */}
        <ChartCard title="Cumulative Trend" subtitle="Total notes over time">
          <div className="h-72">
            <Line data={lineData} options={lineOptions} />
          </div>
        </ChartCard>
      </div>

      {/* Bottom row: Tag progress bars + Upcoming reminders */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Tag progress bars */}
        {tagEntries.length > 0 && (
          <ChartCard title="Tag Usage" subtitle="Distribution by count">
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {tagEntries.map(([tag, count], i) => (
                <div key={tag} className="flex items-center gap-3">
                  <div className="flex items-center gap-2 w-24 shrink-0">
                    <div
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: TAG_CHART_COLORS[i % TAG_CHART_COLORS.length] }}
                    />
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-300 truncate">{tag}</span>
                  </div>
                  <div className="flex-1 h-2 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${(count / maxTagCount) * 100}%`,
                        backgroundColor: TAG_CHART_COLORS[i % TAG_CHART_COLORS.length],
                      }}
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-500 dark:text-slate-400 w-8 text-right">{count}</span>
                </div>
              ))}
            </div>
          </ChartCard>
        )}

        {/* Upcoming reminders */}
        <ChartCard
          title="Upcoming Reminders"
          subtitle={`${data.upcomingReminders.length} upcoming`}
          icon={<BellIcon size={16} />}
        >
          {data.upcomingReminders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-slate-400 dark:text-slate-500">
              <BellIcon size={28} />
              <span className="text-sm mt-2">No upcoming reminders</span>
            </div>
          ) : (
            <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
              {data.upcomingReminders.map((note) => (
                <div
                  key={note.id}
                  className="flex items-start gap-3 p-3 bg-gradient-to-r from-orange-50 to-amber-50/50 dark:from-orange-900/15 dark:to-amber-900/10 rounded-xl border border-orange-100/80 dark:border-orange-800/20"
                >
                  <div className="w-8 h-8 bg-[#ff6b21]/10 dark:bg-[#ff6b21]/20 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                    <ClockIcon size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 truncate">
                      {note.title}
                    </div>
                    <div className="text-[11px] text-[#ff6b21] dark:text-orange-400 font-medium mt-0.5">
                      {new Date(note.reminder!).toLocaleString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </ChartCard>
      </div>
    </div>
  );
}

/* --- Reusable chart card wrapper --- */
function ChartCard({
  title,
  subtitle,
  icon,
  className = "",
  children,
}: {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 p-5 backdrop-blur-sm ${className}`}>
      <div className="flex items-center gap-2 mb-4">
        {icon && <span className="text-[#ff6b21]">{icon}</span>}
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">{title}</h3>
          {subtitle && <p className="text-[11px] text-slate-400 dark:text-slate-500">{subtitle}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

/* --- Stat card with gradient icon --- */
function StatCard({
  label,
  value,
  icon,
  gradient,
  weekChange,
  monthChange,
  suffix = "",
}: {
  label: string;
  value: string | number;
  icon: ReactNode;
  gradient: string;
  weekChange?: number;
  monthChange?: number;
  suffix?: string;
}) {
  return (
    <div className="relative overflow-hidden bg-white dark:bg-slate-800/80 rounded-2xl border border-slate-200/80 dark:border-slate-700/60 p-5 backdrop-blur-sm group hover:shadow-lg hover:shadow-slate-200/50 dark:hover:shadow-none transition-all duration-300">
      {/* Background decorative circle */}
      <div className={`absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br ${gradient} opacity-[0.07] rounded-full group-hover:opacity-[0.12] transition-opacity`} />

      <div className={`w-10 h-10 bg-gradient-to-br ${gradient} rounded-xl flex items-center justify-center mb-3 shadow-lg shadow-slate-200/50 dark:shadow-none`}>
        <span className="text-white">{icon}</span>
      </div>

      <div className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
        {value}{suffix && <span className="text-xs font-medium text-slate-400 ml-0.5">{suffix}</span>}
      </div>
      <div className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">{label}</div>

      {(weekChange !== undefined || monthChange !== undefined) && (
        <div className="flex flex-wrap gap-1.5 mt-3">
          {weekChange !== undefined && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-800/30">
              +{weekChange} week
            </span>
          )}
          {monthChange !== undefined && (
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800/30">
              +{monthChange} month
            </span>
          )}
        </div>
      )}
    </div>
  );
}
