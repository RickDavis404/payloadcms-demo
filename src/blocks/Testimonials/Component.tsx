import React from 'react'
import { cn } from '@/utilities/ui'
import RichText from '@/components/RichText'
import type { TestimonialsBlock as TestimonialsBlockProps } from '@/payload-types'

const bgClasses: Record<string, string> = {
  gold: 'bg-[var(--tenant-accent)] text-white',
  navy: 'bg-[var(--tenant-primary)] text-white',
  white: 'bg-white text-gray-900',
  lightGray: 'bg-[var(--tenant-bg-light,#f3f4f6)] text-gray-900',
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5 text-yellow-400">
      {[1, 2, 3, 4, 5].map((star) => (
        <span key={star} className={star <= rating ? '' : 'opacity-30'}>
          ★
        </span>
      ))}
    </div>
  )
}

export const TestimonialsBlock: React.FC<TestimonialsBlockProps> = ({
  introContent,
  reviews,
  layout,
  backgroundColor,
}) => {
  const bg = bgClasses[backgroundColor || 'white'] || bgClasses.white
  const isGrid = layout !== 'list'

  return (
    <div className={cn('w-full py-16', bg)}>
      <div className="container">
        {introContent && (
          <div className="text-center mb-12">
            <RichText data={introContent} enableGutter={false} />
          </div>
        )}
        <div
          className={cn(
            isGrid
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
              : 'flex flex-col gap-6 max-w-3xl mx-auto',
          )}
        >
          {reviews?.map((review, i) => (
            <div
              key={i}
              className="p-6 rounded-lg border border-gray-200 bg-white text-gray-900 shadow-sm"
            >
              <Stars rating={review.rating || 5} />
              <p className="mt-3 italic text-gray-700">&ldquo;{review.quote}&rdquo;</p>
              <div className="mt-4 flex items-center justify-between">
                <span className="font-semibold">{review.author}</span>
                {review.date && (
                  <span className="text-sm text-gray-500">{review.date}</span>
                )}
              </div>
              {review.reply && (
                <div className="mt-3 pl-4 border-l-2 border-[var(--tenant-accent)] text-sm text-gray-600">
                  <span className="font-semibold">Reply:</span> {review.reply}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
