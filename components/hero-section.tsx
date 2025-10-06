"use client"

import { Button } from "@/components/ui/button"
import { ExternalLink, Play } from "lucide-react"
import { motion } from "framer-motion"

export function HeroSection() {
  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      {/* Left Content */}
      <div className="space-y-6">
        <div className="space-y-4">
          <h2 className="text-4xl font-bold text-foreground leading-tight">
            Evaluate performance of your ads on all levels
          </h2>
          <p className="text-base text-muted-foreground leading-relaxed max-w-xl">
            Ads Manager is your actionable full-funnel view on both Apple Search Ads stats and post-install metrics to
            take educated actions & accelerate ROAS.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="outline" className="gap-2 bg-transparent">
            <ExternalLink className="h-4 w-4" />
            How to read the metrics
          </Button>
          <Button variant="ghost">Skip</Button>
        </div>
      </div>

      {/* Right Video Card */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 via-orange-600 to-orange-700 p-8 shadow-lg"
      >
        <div className="relative z-10 flex flex-col justify-between h-full min-h-[280px]">
          <div className="space-y-2">
            <p className="text-sm font-medium text-orange-100">A Video Guide</p>
            <h3 className="text-2xl font-bold text-white">AppStorys aqua apple ads</h3>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="self-start mt-8 flex items-center justify-center h-16 w-16 rounded-full bg-black/30 backdrop-blur-sm hover:bg-black/40 transition-colors"
          >
            <Play className="h-7 w-7 text-white fill-white ml-1" />
          </motion.button>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-400/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-orange-700/30 rounded-full blur-2xl" />
      </motion.div>
    </div>
  )
}
