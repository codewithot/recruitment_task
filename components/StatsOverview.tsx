interface StatSection {
  title: string
  icon: string
  stats: {
    label: string
    value: string
  }[]
}

const sections: StatSection[] = [
  {
    title: 'Listings Overview',
    icon: 'building',
    stats: [
      { label: 'Total', value: '1.8k' },
      { label: 'Active', value: '80' },
      { label: 'Archived', value: '1k' }
    ]
  },
  {
    title: 'Users Overview',
    icon: 'users',
    stats: [
      { label: 'Total', value: '20.7k' },
      { label: 'Riders', value: '8.5k' },
      { label: 'Subscribers', value: '7.5k' }
    ]
  }
]

export default function StatsOverview() {
  return (
    <div className="space-y-6">
      {sections.map((section, index) => (
        <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center">
                {section.icon === 'building' ? (
                  <svg className="w-6 h-6 text-[#2563EB]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6 text-[#2563EB]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                )}
              </div>
              <h3 className="font-semibold text-gray-900">{section.title}</h3>
            </div>

            <button className="text-[#2563EB] text-sm font-medium hover:underline flex items-center gap-1">
              View all
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {section.stats.map((stat, statIndex) => (
              <div key={statIndex}>
                <div className="text-sm text-gray-500 mb-1">{stat.label}</div>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
