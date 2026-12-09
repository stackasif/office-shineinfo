
"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// Analytics dummy data
import {
  campaignData,
  collaborationData,
  chartColors,
  totalCollaborations,
} from "../../data/dashboard/dashboardAnalyticsData";

export default function DashboardAnalytics() {
  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

      {/* Campaign Requests Chart */}
      <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5 xl:col-span-2">

        <div className="mb-6">
          <h3 className="text-sm font-semibold text-[#22201E]">
            Campaign Requests Overview
          </h3>

          <p className="mt-1 text-[11px] text-[#777368]">
            Monthly campaign requests across the marketplace
          </p>
        </div>

        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={campaignData}
              margin={{ top: 5, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                stroke="#DDD9CD"
                strokeDasharray="3 5"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#777368", fontSize: 11 }}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#777368", fontSize: 10 }}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#F7F6F0",
                  border: "1px solid #D4D0C3",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />

              <Bar
                dataKey="requests"
                fill="#A58A58"
                radius={[5, 5, 0, 0]}
                maxBarSize={32}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Collaboration Performance Chart */}
      <div className="rounded-xl border border-[#D4D0C3] bg-[#F1EFE6] p-5">

        <div className="mb-4">
          <h3 className="text-sm font-semibold text-[#22201E]">
            Collaboration Performance
          </h3>

          <p className="mt-1 text-[11px] text-[#777368]">
            Current collaboration status
          </p>
        </div>

        <div className="relative h-[210px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={collaborationData}
                cx="50%"
                cy="50%"
                innerRadius={58}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
              >
                {collaborationData.map((entry, index) => (
                  <Cell
                    key={entry.name}
                    fill={chartColors[index]}
                  />
                ))}
              </Pie>

              <Tooltip
                contentStyle={{
                  backgroundColor: "#F7F6F0",
                  border: "1px solid #D4D0C3",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Center Total */}
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-semibold text-[#22201E]">
              {totalCollaborations}
            </span>

            <span className="text-[10px] text-[#777368]">
              Total
            </span>
          </div>
        </div>

        {/* Chart Legend */}
        <div className="mt-4 space-y-3">
          {collaborationData.map((item, index) => (
            <div
              key={item.name}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{
                    backgroundColor: chartColors[index],
                  }}
                />

                <span className="text-[11px] text-[#777368]">
                  {item.name}
                </span>
              </div>

              <span className="text-[11px] font-semibold text-[#22201E]">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
