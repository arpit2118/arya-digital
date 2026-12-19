import type { Photo } from '../../data/images'
import { cn } from '../../lib/cn'
import { Container } from '../ui/Container'
import { RevealGroup, RevealItem } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

interface PhotoGalleryProps {
  id: string
  eyebrow?: string
  title: string
  description?: string
  photos: Photo[]
  tone?: 'night' | 'surface'
}

/** Bento-style photo grid: the first photo is featured, the rest fill around it. */
export function PhotoGallery({ id, eyebrow, title, description, photos, tone = 'night' }: PhotoGalleryProps) {
  return (
    <section
      aria-labelledby={id}
      className={cn('py-24 sm:py-28', tone === 'surface' && 'border-y border-line bg-surface')}
    >
      <Container>
        <SectionHeading id={id} eyebrow={eyebrow} title={title} description={description} />
        <RevealGroup className="mt-12 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((photo, i) => (
            <RevealItem
              key={photo.src}
              className={cn(
                'group relative overflow-hidden rounded-2xl border border-line bg-card',
                i === 0 && 'sm:col-span-2 sm:row-span-2',
                i === 1 && 'lg:col-span-2',
              )}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              {photo.caption && (
                <>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-night/85 via-night/10 to-transparent"
                  />
                  <p className="absolute bottom-4 left-4 text-sm font-semibold text-ink">{photo.caption}</p>
                </>
              )}
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  )
}
