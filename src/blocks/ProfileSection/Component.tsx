import React from 'react'
import { cn } from '@/utilities/ui'
import RichText from '@/components/RichText'
import { ImageMedia } from '@/components/Media/ImageMedia'
import type { ProfileSectionBlock as ProfileSectionBlockProps } from '@/payload-types'
import type { Media } from '@/payload-types'

const bgClasses: Record<string, string> = {
  navy: 'bg-[var(--tenant-primary)] text-white',
  white: 'bg-white text-gray-900',
  lightGray: 'bg-[var(--tenant-bg-light,#f3f4f6)] text-gray-900',
}

const shapeClasses: Record<string, string> = {
  circle: 'rounded-full',
  rounded: 'rounded-2xl',
  square: '',
}

export const ProfileSectionBlock: React.FC<ProfileSectionBlockProps> = ({
  image,
  imageShape,
  content,
  quote,
  layout,
  backgroundColor,
}) => {
  const bg = bgClasses[backgroundColor || 'white'] || bgClasses.white
  const shape = shapeClasses[imageShape || 'circle'] || shapeClasses.circle
  const isImageRight = layout === 'imageRight'

  const imageResource = typeof image === 'object' ? (image as Media) : null

  return (
    <div className={cn('w-full py-16', bg)}>
      <div className="container">
        <div
          className={cn(
            'flex flex-col md:flex-row items-center gap-8 md:gap-12',
            isImageRight && 'md:flex-row-reverse',
          )}
        >
          {imageResource && (
            <div className="flex-shrink-0">
              <div className={cn('w-48 h-48 md:w-64 md:h-64 overflow-hidden', shape)}>
                <ImageMedia
                  resource={imageResource}
                  imgClassName="w-full h-full object-cover"
                  fill={false}
                />
              </div>
            </div>
          )}
          <div className="flex-1">
            {content && <RichText data={content} enableGutter={false} />}
            {quote && (
              <blockquote className="mt-6 pl-4 border-l-4 border-[var(--tenant-accent)] italic text-lg">
                &ldquo;{quote}&rdquo;
              </blockquote>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
