"use client"

import { useAppSelector } from "@/lib/hooks"
import { Card } from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { ChevronDown, Plus } from "lucide-react"

export function PerformanceChart() {
  const { chartData } = useAppSelector((state) => state.analytics)

  const formattedData = chartData.map((point) => ({
    time: new Date(point.time).toLocaleDateString("en-US", { month: "short", day: "numeric" }),
    value: point.value,
  }))

  return (
    <Card className="p-6">
      <div className="space-y-6">
        {/* Chart Header */}
        <button className="flex items-center gap-2 group">
          <ChevronDown className="h-5 w-5 text-foreground" />
          <h3 className="text-xl font-semibold text-foreground">Chart</h3>
        </button>

        {/* Chart Legend */}
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border hover:bg-muted/50 transition-colors">
            <Plus className="h-4 w-4 text-muted-foreground" />
          </button>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-orange-500" />
            <span className="text-sm font-medium text-foreground">Spend</span>
          </div>
        </div>

        {/* Chart */}
        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={formattedData} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis
                dataKey="time"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}`}
                domain={[400, 1200]}
                ticks={[430, 775, 1120]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "var(--radius)",
                }}
                labelStyle={{ color: "hsl(var(--popover-foreground))" }}
                formatter={(value: number) => [`$${value.toFixed(2)}`, "Spend"]}
              />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#f97316"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: "#f97316" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  )
}
