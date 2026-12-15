import { formatPrice } from '../lib/format'
import ReportButton from './ReportButton'
import { ModerationTarget } from '../../../backend/src/types/domain'

function TagIcon({ className = 'h-4 w-4' }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3.4 13.4a2 2 0 0 1-.6-1.4V5a2 2 0 0 1 2-2h7a2 2 0 0 1 1.4.6l7.4 7a2 2 0 0 1 0 2.8Z" />
      <path d="M7.5 7.5h.01" />
    </svg>
  )
}

function SparkIcon({ className = 'h-4 w-4' }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m13 2-3 8h7l-6 12 1-9H5l8-11Z" />
    </svg>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const listingKinds = {
  sales: {
    label: 'For sale',
    badge: 'bg-matcha',
    Icon: TagIcon,
    fallback: '/marketplace/for-sale.svg',
    priceClass: 'bg-ink text-paper',
    bodyClass: 'bg-white',
    contactLabel: 'Contact seller',
    personLabel: 'Seller',
    mailLabel: 'Email seller ↗',
  },
  gigs: {
    label: 'Gig',
    badge: 'bg-sun',
    Icon: SparkIcon,
    fallback: '/marketplace/gig.svg',
    priceClass: 'bg-sun text-ink',
    bodyClass: 'bg-sun/15',
    contactLabel: 'Contact gig poster',
    personLabel: 'Offered by',
    mailLabel: 'Email about this gig ↗',
  },
}

const assetUrl = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`

export default function MarketplaceTile({ item, onSelect, onNotice }) {
  const kind = listingKinds[item.category] || listingKinds.sales
  const Icon = kind.Icon

  return (
    <article data-kind={item.category} className={`overflow-hidden border-2 border-ink shadow-hard transition-transform hover:-translate-y-0.5 ${kind.bodyClass}`}>
      <button type="button" onClick={() => onSelect(item)} className="block w-full text-left">
        <div className="relative aspect-square overflow-hidden bg-paper">
          <img
            src={item.image_urls?.[0] || assetUrl(kind.fallback)}
            alt={item.title}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-x-2 top-2 flex flex-wrap items-start justify-between gap-1">
            <span className={`inline-flex items-center gap-1 border-2 border-ink px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest ${kind.badge}`}>
              <Icon className="h-3.5 w-3.5" />
              {kind.label}
            </span>
            {item.is_mine && (
              <span className="border-2 border-ink bg-sun px-2 py-1 font-mono text-[10px] font-bold uppercase tracking-widest">
                Yours
              </span>
            )}
          </div>
          <span className={`absolute bottom-2 left-2 border-2 border-ink px-2.5 py-1 font-mono text-xs font-bold ${kind.priceClass}`}>
            {formatPrice(item.price_jpy, item.category)}
          </span>
        </div>
        <div className={`border-t-2 p-3 ${item.category === 'gigs' ? 'border-dashed' : 'border-solid'} border-ink`}>
          <h2 className="line-clamp-1 font-display text-base font-bold leading-tight">
            {item.title}
          </h2>
          <p className="mt-1 line-clamp-1 font-mono text-xs text-ink/70">
            {kind.personLabel}: {item.author?.name || 'TUJ Student'}{item.location ? ` · ${item.location}` : ''}
          </p>
        </div>
      </button>
      <div className={`border-t-2 ${item.category === 'gigs' ? 'border-dashed' : 'border-solid'} border-ink/35 px-3 py-1.5 text-right`}>
        <ReportButton kind={ModerationTarget.Listing} id={item.id} onNotice={onNotice} className="font-mono text-[10px] uppercase tracking-widest text-ink/60 underline underline-offset-4 hover:text-cherry" />
      </div>
    </article>
  )
}

export { TagIcon, SparkIcon }
