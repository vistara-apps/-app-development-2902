import React from 'react'
import { formatDistanceToNow } from 'date-fns'
import { Activity } from 'lucide-react'

const RecentActivity = ({ records }) => {
  if (!records || records.length === 0) {
    return (
      <div className="text-center py-8 text-text-secondary">
        <Activity size={48} className="mx-auto mb-2 opacity-50" />
        <p>No recent activity</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {records.map((record) => (
        <div key={record.recordId} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="font-medium text-text-primary truncate">
                {record.tokensUsed} tokens used
              </p>
              <p className="text-sm text-text-secondary truncate">
                {formatDistanceToNow(new Date(record.timestamp), { addSuffix: true })}
              </p>
            </div>
          </div>
          <div className="text-right flex-shrink-0 ml-2">
            <p className="font-medium text-text-primary">
              ${record.billedAmount.toFixed(2)}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default RecentActivity