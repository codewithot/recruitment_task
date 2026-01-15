'use client'

import { useState } from 'react'

interface CalendarModalProps {
  show: boolean
  onClose: () => void
}

const DAYS = ['SUN', 'MON', 'TUE', 'WED', 'THURS', 'FRI', 'SAT']
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

export default function CalendarModal({ show, onClose }: CalendarModalProps) {
  const [currentDate, setCurrentDate] = useState(new Date(2023, 10, 16)) // November 2023
  const [selectedDate, setSelectedDate] = useState<number>(16)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  // Get first day of month (0 = Sunday)
  const firstDayOfMonth = new Date(year, month, 1).getDay()
  
  // Get number of days in month
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  
  // Get days from previous month to fill first row
  const daysInPrevMonth = new Date(year, month, 0).getDate()
  
  // Calculate days to show from previous month
  const prevMonthDays: number[] = []
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    prevMonthDays.push(daysInPrevMonth - i)
  }

  // Current month days
  const currentMonthDays = Array.from({ length: daysInMonth }, (_, i) => i + 1)

  // Calculate remaining cells for next month
  const totalCells = Math.ceil((firstDayOfMonth + daysInMonth) / 7) * 7
  const nextMonthDays = totalCells - firstDayOfMonth - daysInMonth

  const goToPrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
    setSelectedDate(0)
  }

  const goToNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
    setSelectedDate(0)
  }

  if (!show) return null

  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="bg-gray-900 rounded-2xl w-full max-w-sm shadow-2xl transform transition-all animate-scaleIn overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-800">
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-white"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
            </svg>
          </button>
          <h2 className="text-white font-semibold text-lg">Calendar</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-white"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        {/* Month Navigation */}
        <div className="flex items-center justify-center gap-6 py-4">
          <button 
            onClick={goToPrevMonth}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-white"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          <span className="text-white font-semibold text-lg min-w-[160px] text-center">
            {MONTHS[month]} {year}
          </span>
          <button 
            onClick={goToNextMonth}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-white"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
            </svg>
          </button>
        </div>

        {/* Day Headers */}
        <div className="grid grid-cols-7 px-4">
          {DAYS.map((day) => (
            <div 
              key={day} 
              className="text-center text-gray-500 text-xs font-medium py-2"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7 gap-1 px-4 pb-6">
          {/* Previous month days */}
          {prevMonthDays.map((day, index) => (
            <div 
              key={`prev-${index}`}
              className="aspect-square flex items-center justify-center text-gray-600 text-sm"
            >
              {day}
            </div>
          ))}

          {/* Current month days */}
          {currentMonthDays.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDate(day)}
              className={`aspect-square flex items-center justify-center text-sm rounded-lg transition-all ${
                selectedDate === day
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'text-white hover:bg-gray-800'
              }`}
            >
              {day}
            </button>
          ))}

          {/* Next month days */}
          {Array.from({ length: nextMonthDays }, (_, i) => (
            <div 
              key={`next-${i}`}
              className="aspect-square flex items-center justify-center text-gray-600 text-sm"
            >
              {month === 10 ? 'DEC ' : ''}{i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
