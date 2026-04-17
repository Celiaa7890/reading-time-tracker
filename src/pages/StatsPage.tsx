import { useMemo, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Area, AreaChart, CartesianGrid } from "recharts";
import { groupByRange } from "../lib/time";
import type { Book, Session } from "../types";

type RangeType = "day" | "week" | "month";

type Props = {
  books: Book[];
  sessions: Session[];
};

const pieColors = ["#8B5E3C", "#C38B5F", "#D4A373", "#B08968", "#6B705C", "#A98467"];

export const StatsPage = ({ books, sessions }: Props) => {
  const [range, setRange] = useState<RangeType>("day");

  const trendData = useMemo(() => groupByRange(sessions, range), [sessions, range]);
  const pieData = useMemo(() => {
    const map = new Map<number, number>();
    sessions.forEach((s) => map.set(s.bookId, (map.get(s.bookId) || 0) + s.durationSec / 60));
    return Array.from(map.entries()).map(([bookId, minutes]) => ({
      name: books.find((b) => b.id === bookId)?.title ?? "未知书籍",
      value: Number(minutes.toFixed(1))
    }));
  }, [sessions, books]);

  return (
    <div className="space-y-6">
      <section className="warm-card p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">阅读趋势</h2>
          <div className="flex gap-2">
            {(["day", "week", "month"] as RangeType[]).map((item) => (
              <button
                key={item}
                className={item === range ? "warm-button-primary" : "warm-button-secondary"}
                onClick={() => setRange(item)}
              >
                {item === "day" ? "按天" : item === "week" ? "按周" : "按月"}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-4 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8B5E3C" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#8B5E3C" stopOpacity={0.03} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#D9C7B4" />
              <XAxis dataKey="name" stroke="#8B5E3C" />
              <YAxis stroke="#8B5E3C" />
              <Tooltip />
              <Area type="monotone" dataKey="minutes" stroke="#8B5E3C" fill="url(#areaGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="warm-card p-6">
        <h2 className="text-lg font-semibold">书籍时长占比（分钟）</h2>
        <div className="mt-4 h-80">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={120} label>
                {pieData.map((_, idx) => (
                  <Cell key={idx} fill={pieColors[idx % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
};
