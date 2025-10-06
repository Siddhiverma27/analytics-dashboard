"use client"

import { Provider } from "react-redux"
import { store } from "@/lib/store"
import { Dashboard } from "@/components/dashboard"

export default function Page() {
  return (
    <Provider store={store}>
      <Dashboard />
    </Provider>
  )
}
