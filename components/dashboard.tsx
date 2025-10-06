"use client"

import { useAppSelector } from "@/lib/hooks"
import { DashboardHeader } from "./dashboard-header"
import { HeroSection } from "./hero-section"
import { MetricsSection } from "./metrics-section"
import { PerformanceChart } from "./performance-chart"
import { DataTable } from "./data-table"
import { motion } from "framer-motion"

export function Dashboard() {
  const { isLoading } = useAppSelector((state) => state.analytics)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <main className="container mx-auto px-6 py-8">
        {isLoading ? (
          <div className="flex items-center justify-center h-96">
            <div className="text-muted-foreground">Loading...</div>
          </div>
        ) : (
          <motion.div className="space-y-8" variants={containerVariants} initial="hidden" animate="visible">
            <motion.div variants={itemVariants}>
              <HeroSection />
            </motion.div>
            <motion.div variants={itemVariants}>
              <MetricsSection />
            </motion.div>
            <motion.div variants={itemVariants}>
              <PerformanceChart />
            </motion.div>
            <motion.div variants={itemVariants}>
              <DataTable />
            </motion.div>
          </motion.div>
        )}
      </main>
    </div>
  )
}
