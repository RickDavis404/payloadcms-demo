'use client'

import React from 'react'
import { cn } from '@/utilities/ui'
import RichText from '@/components/RichText'
import type { FAQBlock as FAQBlockProps } from '@/payload-types'

const bgClasses: Record<string, string> = {
  navy: 'bg-[var(--tenant-primary)] text-white',
  white: 'bg-white text-gray-900',
  lightGray: 'bg-[var(--tenant-bg-light,#f3f4f6)] text-gray-900',
}

export const FAQBlock: React.FC<FAQBlockProps> = ({
  introContent,
  items,
  backgroundColor,
}) => {
  const bg = bgClasses[backgroundColor || 'white'] || bgClasses.white

  return (
    <div className={cn('w-full py-16', bg)}>
      <div className="container max-w-3xl mx-auto">
        {introContent && (
          <div className="text-center mb-12">
            <RichText data={introContent} enableGutter={false} />
          </div>
        )}
        <div className="space-y-3">
          {items?.map((item, i) => (
            <details
              key={i}
              className="group border border-gray-200 rounded-lg bg-white text-gray-900 overflow-hidden"
            >
              <summary className="cursor-pointer px-6 py-4 font-semibold text-lg flex items-center justify-between hover:bg-gray-50 transition-colors">
                {item.question}
                <span className="ml-2 text-[var(--tenant-accent)] transition-transform group-open:rotate-45 text-2xl leading-none">
                  +
                </span>
              </summary>
              <div className="px-6 pb-4 text-gray-700">
                {item.answer && <RichText data={item.answer} enableGutter={false} />}
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  )
}
