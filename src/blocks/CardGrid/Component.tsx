'use client'
import React from 'react'
import { cn } from '@/utilities/ui'
import RichText from '@/components/RichText'
import { useTenantBasePath } from '@/providers/Tenant'
import type { CardGridBlock as CardGridBlockProps } from '@/payload-types'

const bgClasses: Record<string, string> = {
  gold: 'bg-[var(--tenant-accent)] text-white',
  navy: 'bg-[var(--tenant-primary)] text-white',
  white: 'bg-white text-gray-900',
  lightGray: 'bg-[var(--tenant-bg-light,#f3f4f6)] text-gray-900',
}

const colClasses: Record<string, string> = {
  '2': 'md:grid-cols-2',
  '3': 'md:grid-cols-2 lg:grid-cols-3',
  '4': 'md:grid-cols-2 lg:grid-cols-4',
}

export const CardGridBlock: React.FC<CardGridBlockProps> = ({
  introContent,
  style,
  cards,
  columns,
  backgroundColor,
}) => {
  const basePath = useTenantBasePath()
  const prefixUrl = (url: string) =>
    basePath && url.startsWith('/') && !url.startsWith('/admin') ? `${basePath}${url}` : url
  const bg = bgClasses[backgroundColor || 'white'] || bgClasses.white
  const cols = colClasses[columns || '3'] || colClasses['3']

  return (
    <div className={cn('w-full py-16', bg)}>
      <div className="container">
        {introContent && (
          <div className="text-center mb-12">
            <RichText data={introContent} enableGutter={false} />
          </div>
        )}
        <div className={cn('grid grid-cols-1 gap-8', cols)}>
          {cards?.map((card, i) => {
            if (style === 'numberedSteps') {
              return (
                <div
                  key={i}
                  className="text-center p-6 rounded-lg bg-white/10 backdrop-blur-sm"
                >
                  <div className="w-16 h-16 rounded-full bg-[var(--tenant-accent)] text-white flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    {card.number ?? i + 1}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{card.title}</h3>
                  {card.description && (
                    <RichText data={card.description} enableGutter={false} />
                  )}
                </div>
              )
            }

            if (style === 'infoCards') {
              return (
                <div
                  key={i}
                  className="p-6 rounded-lg border border-gray-200 bg-white text-gray-900 shadow-sm hover:shadow-md transition-shadow"
                >
                  {card.icon && (
                    <div className="text-3xl mb-3">{card.icon}</div>
                  )}
                  <h3 className="text-lg font-bold mb-2">{card.title}</h3>
                  {card.description && (
                    <RichText data={card.description} enableGutter={false} />
                  )}
                  {card.enableLink && card.linkUrl && (
                    <a
                      href={prefixUrl(card.linkUrl)}
                      className="inline-block mt-3 text-[var(--tenant-accent)] font-semibold hover:underline"
                    >
                      {card.linkLabel || 'Learn More'}
                    </a>
                  )}
                </div>
              )
            }

            // serviceCards (default)
            return (
              <div
                key={i}
                className="text-center p-8 rounded-lg border border-gray-200 bg-white text-gray-900 shadow-sm hover:shadow-lg transition-shadow"
              >
                {card.icon && (
                  <div className="w-16 h-16 rounded-full bg-[var(--tenant-accent)] text-white flex items-center justify-center text-2xl mx-auto mb-4">
                    {card.icon}
                  </div>
                )}
                <h3 className="text-xl font-bold mb-3">{card.title}</h3>
                {card.description && (
                  <RichText data={card.description} enableGutter={false} />
                )}
                {card.enableLink && card.linkUrl && (
                  <a
                    href={prefixUrl(card.linkUrl)}
                    className="inline-block mt-4 px-6 py-2 bg-[var(--tenant-accent)] text-white rounded font-semibold hover:opacity-90 transition-opacity"
                  >
                    {card.linkLabel || 'Learn More'}
                  </a>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
