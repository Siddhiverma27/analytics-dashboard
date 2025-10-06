"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ChevronDown, Filter, Grid3x3, Download, X, Shield, TrendingUp } from "lucide-react"
import { motion } from "framer-motion"

export function DataTable() {
  const [activeFilter, setActiveFilter] = useState("Running")

  const tableData = [
    {
      id: 1,
      keyword: "[flyers]",
      cptBid: "$1.21",
      keywordType: "B",
      deliveryStatus: "Running",
      adGroupName: "Competitor",
    },
    {
      id: 2,
      keyword: "[idfc first bank]",
      cptBid: "$1.21",
      keywordType: "B",
      deliveryStatus: "Running",
      adGroupName: "Competitor",
    },
    {
      id: 3,
      keyword: "[kotak bank]",
      cptBid: "$1.21",
      keywordType: "B",
      deliveryStatus: "Running",
      adGroupName: "Competitor",
    },
    {
      id: 4,
      keyword: "[kotak shares]",
      cptBid: "$1.21",
      keywordType: "B",
      deliveryStatus: "Running",
      adGroupName: "Competitor",
    },
  ]

  return (
    <Card className="p-6">
      <div className="space-y-4">
        {/* Action Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="outline" className="gap-2 bg-transparent">
              <Plus className="h-4 w-4 text-orange-600" />
              <span className="font-medium">Actions</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
            <Button variant="outline" className="gap-2 bg-transparent">
              <span className="font-medium">Rules</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
            <Button variant="outline" className="gap-2 bg-transparent">
              <span className="font-medium">Quick Edit</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
            <Button variant="outline" className="gap-2 bg-transparent">
              <span className="font-medium">Labels</span>
              <ChevronDown className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Filter className="h-4 w-4" />
              Filters
            </Button>
            <Button variant="outline" size="sm" className="gap-2 bg-transparent">
              <Grid3x3 className="h-4 w-4" />
              Columns
            </Button>
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Active Filters */}
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <Badge variant="secondary" className="gap-2 px-3 py-1.5">
            Delivery Status: {activeFilter}
            <button onClick={() => setActiveFilter("")}>
              <X className="h-3 w-3" />
            </button>
          </Badge>
          <Button variant="ghost" size="sm" className="h-8 text-xs">
            Add Filter
            <Plus className="h-3 w-3 ml-1" />
          </Button>
          <div className="ml-auto flex items-center gap-4">
            <Button variant="ghost" size="sm" className="text-orange-600 hover:text-orange-700">
              Save
            </Button>
            <Button variant="ghost" size="sm">
              Clear
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="rounded-md border border-border">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="w-12">
                  <Checkbox />
                </TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Keyword</TableHead>
                <TableHead>CPT bid</TableHead>
                <TableHead>Keyword type</TableHead>
                <TableHead>Protection</TableHead>
                <TableHead>Delivery status</TableHead>
                <TableHead>Ad group name</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow className="border-b-0 bg-muted/30">
                <TableCell colSpan={8} className="py-2 text-xs text-muted-foreground">
                  Selected 0 of 10 <span className="text-orange-600 ml-2 cursor-pointer">Select all 75 keywords</span>
                </TableCell>
              </TableRow>
              {tableData.map((row, index) => (
                <motion.tr
                  key={row.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="border-b border-border hover:bg-muted/50 transition-colors"
                >
                  <TableCell>
                    <Checkbox />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-orange-500" />
                      <div className="h-3 w-3 rounded-full bg-orange-500" />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{row.keyword}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {row.cptBid}
                      <TrendingUp className="h-3 w-3 text-muted-foreground" />
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700 hover:bg-blue-100">
                      {row.keywordType}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Shield className="h-4 w-4 text-red-500" />
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-orange-500" />
                      <span className="text-sm">{row.deliveryStatus}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{row.adGroupName}</TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </Card>
  )
}

function Plus({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  )
}
