import React from 'react'

const StatsCard = ({ title, value, icon: Icon, color }) => {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-text-secondary truncate">{title}</p>
          <p className="text-xl lg:text-2xl font-bold text-text-primary mt-1 truncate">{value}</p>
        </div>
        <div className={`p-3 rounded-lg bg-gray-100 flex-shrink-0 ml-2 ${color}`}>
          <Icon size={24} />
        </div>
      </div>
    </div>
  )
}

export default StatsCard