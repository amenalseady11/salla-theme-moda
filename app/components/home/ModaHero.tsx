import { memo } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { getCdnImageSrcSet, getCdnImageUrl } from '@salla.sa/twilight-theme-engine/utils/cdn-image';
import { blockLinkUrl } from '../../lib/blockLink';

/**
 * Season cover (غلاف الموسم): the Velora theme's own home block, declared in
 * twilight.json as `home.moda-hero` and registered in app/router.tsx.
 * Styling: app/styles/06-theme/_moda.scss.
 */

/** One item of the block's `highlights` collection (twilight.json `highlights.*`). */
export interface HeroHighlight {
  title?: string;
  text?: string;
  url?: string;
  url__type?: string;
}

export interface ModaHeroData {
  image?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  button_text?: string;
  /** twilight.json `url`: where the button goes. */
  url?: string;
  url__type?: string;
  badge?: string;
  highlights?: HeroHighlight[];
  position?: number;
  [key: string]: unknown;
}

export interface ModaHeroProps {
  data: ModaHeroData;
}

/** CDN widths for the block's photo, so the browser never downloads the original upload. */
const WIDTHS = [480, 640, 828, 1080, 1280] as const;

const text = (value: unknown) => (typeof value === 'string' ? value.trim() : '');

export const ModaHero = memo(function ModaHero({ data }: ModaHeroProps) {
  const title = text(data.title);
  const image = text(data.image);
  if (!title && !image) return null;

  const href = blockLinkUrl(data);
  const buttonText = text(data.button_text);
  const links = (data.highlights ?? []).filter((item) => text(item.title)).slice(0, 4);
  const eager = !data.position;

  return (
    <div className="moda-hero">
      <div className="moda-hero__frame">
        {image && (
          <img
            className="moda-hero__image"
            src={getCdnImageUrl(image, { width: 1280 }) ?? image}
            srcSet={getCdnImageSrcSet(image, WIDTHS)}
            sizes="100vw"
            width="1600"
            height="900"
            alt={title}
            loading={eager ? 'eager' : 'lazy'}
            decoding={eager ? 'sync' : 'async'}
          />
        )}
        <div className="moda-hero__caption container">
          {text(data.badge) && <span className="moda-hero__badge">{text(data.badge)}</span>}
          {text(data.eyebrow) && <p className="moda-hero__eyebrow">{text(data.eyebrow)}</p>}
          {title && <h2 className="moda-hero__title">{title}</h2>}
          {text(data.description) && <p className="moda-hero__desc">{text(data.description)}</p>}
          {href && buttonText && (
            <Link to={href} className="theme-btn">
              {buttonText}
            </Link>
          )}
        </div>
      </div>
      {links.length > 0 && (
        <nav className="moda-hero__links container" aria-label={title || undefined}>
          {links.map((item, index) => {
            const to = blockLinkUrl(item);
            return to ? (
              <Link key={index} to={to} className="moda-hero__link">
                {text(item.title)}
              </Link>
            ) : (
              <span key={index} className="moda-hero__link">
                {text(item.title)}
              </span>
            );
          })}
        </nav>
      )}
    </div>
  );
});
