'use client'

import { useState } from 'react'

const chartData = [
  { month: 'Jan', values: [35, 28, 20] },
  { month: 'Feb', values: [25, 30, 22] },
  { month: 'Mar', values: [30, 20, 25] },
  { month: 'Apr', values: [28, 32, 18] },
  { month: 'May', values: [45, 38, 25] },
  { month: 'Jun', values: [38, 42, 28] },
  { month: 'Jul', values: [35, 30, 32] },
  { month: 'Aug', values: [40, 35, 28] },
  { month: 'Sep', values: [42, 38, 30] }
]

const maxValue = 50
const CHART_HEIGHT = 160
const CHART_WIDTH = 400

const metrics = [
  { label: 'Total Inflow', value: '₦120,000,000.00', change: 2.5, positive: true, color: '#1B4332' },
  { label: 'MRR', value: '₦50,000,000.00', change: 2.5, positive: true, color: '#1B4332' },
  { label: 'Commission Revenue', value: '₦200,000,000.00', change: 0.5, positive: true, color: '#1B4332' },
  { label: 'GMV', value: '₦100,000,000.00', change: 0.5, positive: false, color: '#7C3AED' }
]

const periods = ['1 Week', '1 Month', '1 Year']
const barColors = ['#3b82f6', '#22c55e', '#f87171']

// SVG-based bar chart component
function BarChart() {
  const barWidth = 8
  const barGap = 3
  const monthGap = 25
  const groupWidth = barWidth * 3 + barGap * 2

  return (
    <div className="flex">
      {/* Y-axis labels */}
      <div className="flex flex-col justify-between text-xs text-gray-400 pr-2 w-8" style={{ height: CHART_HEIGHT }}>
        <span>50m</span>
        <span>40m</span>
        <span>30m</span>
        <span>20m</span>
        <span>10m</span>
        <span>0</span>
      </div>

      {/* SVG Chart */}
      <div className="flex-1">
        <svg width="100%" height={CHART_HEIGHT} viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`} preserveAspectRatio="xMidYMax meet">
          {/* Grid lines */}
          {[0, 0.2, 0.4, 0.6, 0.8, 1].map((ratio, i) => (
            <line
              key={i}
              x1="0"
              y1={CHART_HEIGHT * ratio}
              x2={CHART_WIDTH}
              y2={CHART_HEIGHT * ratio}
              stroke="#e5e7eb"
              strokeWidth="1"
            />
          ))}

          {/* Bars */}
          {chartData.map((data, monthIdx) => {
            const monthX = monthIdx * (groupWidth + monthGap) + 10
            return (
              <g key={monthIdx}>
                {data.values.map((value, barIdx) => {
                  const barHeight = (value / maxValue) * CHART_HEIGHT
                  const barX = monthX + barIdx * (barWidth + barGap)
                  const barY = CHART_HEIGHT - barHeight
                  return (
                    <rect
                      key={barIdx}
                      x={barX}
                      y={barY}
                      width={barWidth}
                      height={barHeight}
                      fill={barColors[barIdx]}
                      rx="2"
                    />
                  )
                })}
              </g>
            )
          })}
        </svg>

        {/* X-axis labels */}
        <div className="flex justify-between mt-2 px-2">
          {chartData.map((d, i) => (
            <span key={i} className="text-xs text-gray-500">{d.month}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function SalesOverview() {
  const [selectedPeriod, setSelectedPeriod] = useState('1 Year')

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Sales Overview</h2>
          <p className="text-sm text-gray-500 mt-1">Showing overview Jan 2022 - Sep 2022</p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          <button className="px-6 py-2 border border-gray-300 rounded-full text-sm font-medium hover:bg-gray-50">
            View Transactions
          </button>
          <div className="flex gap-1">
            {periods.map((p) => (
              <button
                key={p}
                onClick={() => setSelectedPeriod(p)}
                className={`px-4 py-2 text-sm font-medium rounded-lg ${selectedPeriod === p ? 'bg-gray-900 text-white' : 'text-gray-600 hover:bg-gray-100'
                  }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Chart */}
        <div className="flex-1 min-w-0">
          <BarChart />
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-3 lg:w-80 shrink-0">
          {metrics.map((m, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-3 border border-gray-200 overflow-hidden"
            >
              <div className="text-sm font-bold leading-tight truncate" style={{ color: m.color }}>
                {m.value}
              </div>
              <div className="flex items-center gap-1 mt-2 flex-wrap">
                <span className="text-[10px] text-gray-500">{m.label}</span>
                <span className={`flex items-center gap-1 text-[10px] ${m.positive ? 'text-green-500' : 'text-red-500'}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${m.positive ? 'bg-green-500' : 'bg-red-500'}`}></span>
                  {m.change}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
