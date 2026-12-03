"use client";

import { ArcElement, BarElement, CategoryScale, Chart as ChartJS, Legend, LinearScale, Tooltip, type ChartOptions } from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Legend, Tooltip);

type Activity = { key: string; label: string; count: number };
type ContentMix = { type: string; count: number };

const colors = ["#e7a52b", "#bf8b2d", "#a7adb4", "#707780", "#4d555f", "#343b43"];
const prettyName: Record<string, string> = {
  project: "Projects",
  gallery: "Gallery media",
  product: "Products",
  certificate: "Certificates",
  tender: "Notices & tenders",
  blog: "Blog posts",
};

export function DashboardAnalytics({ activity, contentMix }: { activity: Activity[]; contentMix: ContentMix[] }) {
  const monthData = {
    labels: activity.map((month) => month.label),
    datasets: [{
      data: activity.map((month) => month.count),
      backgroundColor: "#e7a52b",
      hoverBackgroundColor: "#f0b84d",
      borderRadius: 3,
      maxBarThickness: 42,
    }],
  };
  const mixData = {
    labels: contentMix.map((item) => prettyName[item.type] ?? item.type),
    datasets: [{
      data: contentMix.map((item) => item.count),
      backgroundColor: colors,
      borderColor: "#171b20",
      borderWidth: 3,
      hoverOffset: 5,
    }],
  };
  const barOptions: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { displayColors: false } },
    scales: {
      x: { grid: { display: false }, border: { display: false }, ticks: { color: "#5e6268", font: { family: "Inter, sans-serif", size: 12 } } },
      y: { beginAtZero: true, border: { display: false }, grid: { color: "rgba(11,13,15,.08)" }, ticks: { color: "#777d83", precision: 0, stepSize: 1, font: { size: 11 } } },
    },
  };
  const doughnutOptions: ChartOptions<"doughnut"> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "72%",
    plugins: {
      tooltip: { displayColors: true },
      legend: { position: "bottom", labels: { color: "#e9e5dc", padding: 16, boxWidth: 8, boxHeight: 8, usePointStyle: true, pointStyle: "circle", font: { family: "Inter, sans-serif", size: 11 } } },
    },
  };
  const total = contentMix.reduce((sum, item) => sum + item.count, 0);

  return (
    <section aria-labelledby="analytics-heading" className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="section-label text-amber-deep">Performance</p>
          <h2 className="mt-2 font-heading text-xl font-bold tracking-tight text-carbon sm:text-2xl" id="analytics-heading">Content analytics</h2>
        </div>
        <p className="text-xs font-medium text-carbon/55">Live CMS totals · last 6 months</p>
      </div>
      <div className="grid gap-4 xl:grid-cols-[1.35fr_1fr]">
        <article className="border border-carbon/12 bg-surface p-4 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div><h3 className="font-heading text-base font-bold text-carbon">Publishing activity</h3><p className="mt-1 text-xs text-carbon/55">Published items by month</p></div>
            <span className="border border-carbon/10 bg-surface px-2.5 py-1 text-[11px] font-semibold text-carbon/65">6 months</span>
          </div>
          <div aria-label="Bar chart of published items by month" className="relative mt-5 h-56 sm:h-64" role="img"><Bar aria-hidden="true" data={monthData} options={barOptions} />{activity.every((month) => month.count === 0) && <span className="pointer-events-none absolute inset-0 grid place-items-center text-xs font-medium text-carbon/45">No publishing activity in this period</span>}</div>
        </article>
        <article className="border border-graphite bg-brand-dark p-4 text-paper shadow-[0_16px_40px_rgb(11_13_15/.12)] sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div><h3 className="font-heading text-base font-bold">Content mix</h3><p className="mt-1 text-xs text-paper/55">Records across CMS sections</p></div>
            <span className="border border-white/12 bg-surface/5 px-2.5 py-1 text-[11px] font-semibold text-paper/75">{total} total</span>
          </div>
          <div aria-label="Doughnut chart of content records by section" className="relative mt-5 h-64" role="img"><Doughnut aria-hidden="true" data={mixData} options={doughnutOptions} />{total === 0 && <span className="pointer-events-none absolute inset-0 grid place-items-center text-xs font-medium text-paper/55">No content added yet</span>}</div>
        </article>
      </div>
    </section>
  );
}
