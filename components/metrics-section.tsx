"use client"

import { useAppSelector } from "@/lib/hooks"
import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"

export function MetricsSection() {
  const { metrics } = useAppSelector((state) => state.analytics)

  const metricsData = [
    { label: "Conversions ROAS:", value: "0.00%", change: "0%" },
    { label: "Conversions ROAS:", value: "$6,109.89", change: "+27.42%", isPositive: true },
    { label: "Conversions ROAS:", value: "0.00%", change: "0%" },
    { label: "Conversions ROAS:", value: "$2,101", change: "0%" },
    { label: "Conversions ROAS:", value: "$2.91", change: "0%" },
    { label: "Conversions ROAS:", value: "0", change: "0%" },
    { label: "Conversions ROAS:", value: "$0.00", change: "0%" },
  ]

  return (
    <div className="space-y-6">
      {/* Total Summary Section */}
      <div>
        <button className="flex items-center gap-2 mb-6 group">
          <ChevronDown className="h-5 w-5 text-foreground" />
          <h3 className="text-xl font-semibold text-foreground">Total Summary</h3>
        </button>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {metricsData.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))}
        </div>
      </div>
    </div>
  )
}

interface MetricCardProps {
  label: string
  value: string
  change: string
  isPositive?: boolean
}

function MetricCard({ label, value, change, isPositive }: MetricCardProps) {
  return (
    <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Card className="p-4 h-full border border-border">
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground font-medium">{label}</p>
          <div className="space-y-1">
            <p className="text-2xl font-bold text-foreground">{value}</p>
            <p
              className={`text-xs font-medium ${
                isPositive ? "text-green-600" : change === "0%" ? "text-muted-foreground" : "text-orange-600"
              }`}
            >
              {change}
            </p>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
