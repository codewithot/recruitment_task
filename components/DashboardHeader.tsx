interface Props {
  onOpenBudget: () => void
  onOpenCalendar: () => void
  isBudgetOpen?: boolean
  isCalendarOpen?: boolean
}

const HeaderAction = ({ icon, label, onClick, isActive }: { icon: React.ReactNode, label: string, onClick?: () => void, isActive?: boolean }) => (
  <div className="relative group flex flex-col items-center">
    <button onClick={onClick} className={`p-2 rounded-lg transition-colors text-white ${isActive ? 'bg-[#2D6A4F]' : 'hover:bg-[#2D6A4F]'}`}>
      {icon}
    </button>
    <div className={`absolute top-full mt-2 px-3 py-1.5 bg-[#1a1f2e] text-white text-xs rounded-lg transition-opacity whitespace-nowrap pointer-events-none z-50 shadow-lg ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#1a1f2e] rotate-45"></div>
      {label}
    </div>
  </div>
)

export default function DashboardHeader({ onOpenBudget, onOpenCalendar, isBudgetOpen, isCalendarOpen }: Props) {
  return (
    <div className="bg-[#1B4332] text-white py-4 px-6 shadow-sm">
      <div className="max-w-[1400px] mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 17L12 22L22 17" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 12L12 17L22 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-xl font-medium">Expert Listing</span>
        </div>

        <div className="flex items-center gap-4">
          <HeaderAction
            label="Budgeting"
            onClick={onOpenBudget}
            isActive={isBudgetOpen}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="4" y="2" width="16" height="20" rx="2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M8 6h8M8 10h8M8 14h2M8 18h2M14 14h2M14 18h2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
          />

          <HeaderAction
            label="Calendar"
            onClick={onOpenCalendar}
            isActive={isCalendarOpen}
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="16" y1="2" x2="16" y2="6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="8" y1="2" x2="8" y2="6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="3" y1="10" x2="21" y2="10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            }
          />

          <HeaderAction
            label="Search Activity"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            }
          />

          <HeaderAction
            label="Payout Center"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            }
          />

          <HeaderAction
            label="Marketplace"
            icon={
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            }
          />

          {/* Profile Avatar */}
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center ml-2 cursor-pointer">
            <span className="text-[#1B4332] font-bold text-lg">D</span>
          </div>
        </div>
      </div>
    </div>
  )
}
