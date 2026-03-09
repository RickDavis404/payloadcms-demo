import React from 'react'
import { cn } from '@/utilities/ui'
import type { StatsBarBlock as StatsBarBlockProps } from '@/payload-types'

const bgClasses: Record<string, string> = {
  gold: 'bg-[var(--tenant-accent)] text-white',
  navy: 'bg-[var(--tenant-primary)] text-white',
  white: 'bg-white text-gray-900',
  lightGray: 'bg-[var(--tenant-bg-light,#f3f4f6)] text-gray-900',
}

export const StatsBarBlock: React.FC<StatsBarBlockProps> = ({ stats, backgroundColor }) => {
  const bg = bgClasses[backgroundColor || 'gold'] || bgClasses.gold

  return (
    <div className={cn('w-full py-10', bg)}>
      <div className="container">
        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {stats?.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl md:text-4xl font-bold">{stat.value}</div>
              <div className="text-sm md:text-base mt-1 opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
