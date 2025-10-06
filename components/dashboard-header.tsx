"use client"

import { useAppSelector, useAppDispatch } from "@/lib/hooks"
import { Calendar } from "lucide-react"
import { motion } from "framer-motion"

export function DashboardHeader() {
  const { selectedAccount, dateRange } = useAppSelector((state) => state.analytics)
  const dispatch = useAppDispatch()

  const tabs = [
    "Accounts",
    "Apps",
    "Campaigns",
    "Ad groups",
    "Ad group settings",
    "Keywords",
    "Search terms",
    "Negative keywords",
    "Ads",
    "CPP",
  ]

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="border-b border-border bg-background"
    >
      <div className="container mx-auto px-6 py-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-semibold text-foreground">All ad accounts</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span className="font-medium">Last 7 Days</span>
            <span className="font-semibold text-foreground">Jul 5 - Jul 11, 2025</span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-6 border-b border-border -mb-px">
          {tabs.map((tab, index) => (
            <button
              key={tab}
              className={`pb-3 text-sm font-medium transition-colors relative ${
                index === 5
                  ? "text-orange-600 border-b-2 border-orange-600"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </nav>
      </div>
    </motion.header>
  )
}
