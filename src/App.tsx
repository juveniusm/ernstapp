import { useMemo, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { DEFAULT_TISSUES, ernstAngleDeg, spgrSignal, Tissue } from "./ernst";
import "./App.css";

const FLIP_ANGLES = Array.from({ length: 90 }, (_, i) => i + 1); // 1..90 deg

export default function App() {
  const [tr, setTr] = useState(100);
  const [tissues, setTissues] = useState<Tissue[]>(DEFAULT_TISSUES);

  const setT1 = (id: Tissue["id"], t1: number) =>
    setTissues((prev) => prev.map((t) => (t.id === id ? { ...t, t1 } : t)));

  // Pre-compute the chart data once per (tr, tissues) change.
  const data = useMemo(() => {
    return FLIP_ANGLES.map((flip) => {
      const row: Record<string, number> = { flip };
      for (const t of tissues) row[t.id] = spgrSignal(flip, tr, t.t1);
      return row;
    });
  }, [tr, tissues]);

  return (
    <div className="app">
      <div className="legend">
        {tissues.map((t) => (
          <label key={t.id} className="legend-item">
            <span className="swatch" style={{ background: t.color }} />
            <span>
              {t.name} (T1 ~{" "}
              <input
                className="t1-input"
                type="number"
                min={1}
                step={10}
                value={t.t1}
                onChange={(e) => {
                  const v = Number(e.target.value);
                  if (Number.isFinite(v) && v > 0) setT1(t.id, v);
                }}
              />{" "}
              ms)
            </span>
          </label>
        ))}
      </div>

      <div className="tr-row">
        <label className="tr-label" htmlFor="tr-input">
          TR
        </label>
        <input
          className="tr-slider"
          type="range"
          min={1}
          max={5000}
          step={1}
          value={tr}
          onChange={(e) => setTr(Number(e.target.value))}
        />
        <input
          id="tr-input"
          className="tr-input"
          type="number"
          min={1}
          step={10}
          value={tr}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (Number.isFinite(v) && v > 0) setTr(v);
          }}
        />
        <span className="tr-unit">ms</span>
      </div>

      <div className="cards">
        {tissues.map((t) => (
          <div key={t.id} className="card">
            <div className="card-label">{t.name} Ernst angle</div>
            <div className="card-value">
              {Math.round(ernstAngleDeg(tr, t.t1))}°
            </div>
          </div>
        ))}
      </div>

      <div className="chart-wrap">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={data}
            margin={{ top: 8, right: 16, bottom: 32, left: 8 }}
          >
            <CartesianGrid stroke="#cfe0d4" />
            <XAxis
              dataKey="flip"
              type="number"
              domain={[1, 90]}
              ticks={[1, 4, 7, 10, 13, 16, 19, 22, 25, 28, 31, 34, 37, 40, 43, 46, 49, 52, 55, 58, 61, 64, 67, 70, 73, 76, 79, 82, 85, 88]}
              tick={{ fontSize: 11, fill: "#4a7785" }}
              label={{
                value: "Flip angle (°)",
                position: "insideBottom",
                offset: -18,
                fill: "#4a7785",
                fontSize: 12,
              }}
            />
            <YAxis
              tick={{ fontSize: 11, fill: "#4a7785" }}
              tickFormatter={(v) => v.toFixed(2)}
              label={{
                value: "Relative signal (a.u.)",
                angle: -90,
                position: "insideLeft",
                offset: 14,
                style: { textAnchor: "middle", fill: "#4a7785", fontSize: 12 },
              }}
            />
            <Tooltip
              formatter={(v: number) => v.toFixed(4)}
              labelFormatter={(flip: number) => `Flip ${flip}°`}
              contentStyle={{ fontSize: 12 }}
            />
            {tissues.map((t) => (
              <Line
                key={t.id}
                type="monotone"
                dataKey={t.id}
                stroke={t.color}
                strokeWidth={2}
                strokeDasharray={t.dash}
                dot={false}
                isAnimationActive={false}
                name={t.name}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
