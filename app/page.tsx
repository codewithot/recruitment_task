'use client'

import { useState } from 'react'
import DashboardHeader from '@/components/DashboardHeader'
import NavigationBar from '@/components/NavigationBar'
import SalesOverview from '@/components/SalesOverview'
import StatsOverview from '@/components/StatsOverview'
import FeaturedListings from '@/components/FeaturedListings'
import BudgetingModal from '@/components/BudgetingModal'
import CalendarModal from '@/components/CalendarModal'

export default function Home() {
  const [showBudgetModal, setShowBudgetModal] = useState(false)
  const [showCalendarModal, setShowCalendarModal] = useState(false)

  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader
        onOpenBudget={() => setShowBudgetModal(true)}
        onOpenCalendar={() => setShowCalendarModal(true)}
        isBudgetOpen={showBudgetModal}
        isCalendarOpen={showCalendarModal}
      />

      <NavigationBar />

      <div className="max-w-[1400px] mx-auto px-6 py-6">
        <div className="mt-2">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Welcome, Ahmed</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <SalesOverview />
            </div>

            <div>
              <StatsOverview />
            </div>
          </div>

          <div className="mt-8">
            <FeaturedListings />
          </div>
        </div>
      </div>

      <BudgetingModal
        show={showBudgetModal}
        onClose={() => setShowBudgetModal(false)}
      />

      <CalendarModal
        show={showCalendarModal}
        onClose={() => setShowCalendarModal(false)}
      />
    </div>
  )
}

