"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface ChartItem {
  name: string;
  count: number;
}

interface OverviewChartsProps {
  taskStatusData: ChartItem[];
  userRoleData?: ChartItem[];
}

const chartColors = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
];

export function OverviewCharts({
  taskStatusData,
  userRoleData,
}: OverviewChartsProps) {
  const hasTasks = taskStatusData.some((item) => item.count > 0);
  const hasUsers = userRoleData?.some((item) => item.count > 0) ?? false;

  return (
    <div
      className={`grid gap-6 ${userRoleData ? "xl:grid-cols-2" : ""}`}
    >
      <section className="rounded-xl border bg-card p-5">
        <div className="mb-4">
          <h2 className="font-semibold">Tasks by status</h2>
          <p className="text-sm text-muted-foreground">
            Current counts across all tasks
          </p>
        </div>
        {hasTasks ? (
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={taskStatusData}
                margin={{ top: 8, right: 12, left: -20, bottom: 4 }}
              >
                <CartesianGrid stroke="var(--border)" vertical={false} />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                />
                <YAxis
                  allowDecimals={false}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--popover)",
                    borderColor: "var(--border)",
                    borderRadius: "var(--radius)",
                    color: "var(--popover-foreground)",
                  }}
                  cursor={{ fill: "var(--muted)" }}
                />
                <Bar
                  dataKey="count"
                  name="Tasks"
                  fill="var(--chart-1)"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="flex h-72 items-center justify-center text-sm text-muted-foreground">
            No tasks to display yet.
          </div>
        )}
      </section>

      {userRoleData && (
        <section className="rounded-xl border bg-card p-5">
          <div className="mb-4">
            <h2 className="font-semibold">Users by role</h2>
            <p className="text-sm text-muted-foreground">
              Current user distribution
            </p>
          </div>
          {hasUsers ? (
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={userRoleData}
                    dataKey="count"
                    nameKey="name"
                    cx="50%"
                    cy="46%"
                    innerRadius={58}
                    outerRadius={90}
                    paddingAngle={3}
                  >
                    {userRoleData.map((item, index) => (
                      <Cell
                        key={item.name}
                        fill={chartColors[index % chartColors.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--popover)",
                      borderColor: "var(--border)",
                      borderRadius: "var(--radius)",
                      color: "var(--popover-foreground)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="flex h-72 items-center justify-center text-sm text-muted-foreground">
              No users to display yet.
            </div>
          )}
          {hasUsers && (
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
              {userRoleData.map((item, index) => (
                <li className="flex items-center gap-2" key={item.name}>
                  <span
                    aria-hidden="true"
                    className="size-2.5 rounded-full"
                    style={{
                      backgroundColor:
                        chartColors[index % chartColors.length],
                    }}
                  />
                  <span className="text-muted-foreground">
                    {item.name}: {item.count}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
