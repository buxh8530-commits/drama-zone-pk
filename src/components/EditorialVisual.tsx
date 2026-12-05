import React, { useState } from 'react';
import { Clapperboard, Film, Sparkles, Tv, User } from 'lucide-react';
import type { MediaAsset } from '../content/schemas';
import { useApp } from '../context/AppContext';

interface EditorialVisualProps {
  media: MediaAsset;
  title: string;
  subtitle?: string;
  aspectClass?: string;
  className?: string;
  priority?: boolean;
}

const motifIcons = {
  drama: Tv,
  cinema: Film,
  bollywood: Sparkles,
  hollywood: Clapperboard,
  portrait: User,
  stage: Clapperboard,
};

export const EditorialVisual: React.FC<EditorialVisualProps> = ({
  media,
  title,
  subtitle,
  aspectClass = 'aspect-[4/3]',
  className = '',
  priority = false,
}) => {
  const { lang } = useApp();
  const [imgFailed, setImgFailed] = useState(false);
  const Icon = motifIcons[media.motif] || Film;

  const hasValidSrc = Boolean(media.src) && !imgFailed;

  return (
    <div
      className={`relative overflow-hidden bg-[#12141A] border border-white/10 ${aspectClass} ${className}`}
    >
      {hasValidSrc ? (
        <img
          src={media.src}
          alt={media.alt[lang]}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] ${
            media.motif === 'portrait' ? 'scale-[1.08]' : ''
          }`}
        />
      ) : (
        <div className="w-full h-full flex flex-col justify-between p-5 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.14),transparent_58%),linear-gradient(145deg,#161922_0%,#0B0C10_100%)]">
          <div className="flex items-center justify-between text-[#D4AF37]/80">
            <Icon className="w-5 h-5 stroke-[1.5]" aria-hidden="true" />
            <span className="text-[11px] tracking-widest uppercase text-[#A8A29E]">
              DramaZone PK
            </span>
          </div>
          <div className="my-auto py-3">
            <div className="w-10 h-px bg-[#D4AF37]/50 mb-3" />
            <p className="font-display text-lg sm:text-xl text-[#F5F3EE] leading-snug line-clamp-2">
              {title}
            </p>
            {subtitle && (
              <p className="mt-1.5 text-xs text-[#A8A29E] line-clamp-1">{subtitle}</p>
            )}
          </div>
          <div className="flex items-center justify-between border-t border-white/10 pt-2.5 text-[11px] text-[#A8A29E]">
            <span className="truncate">{media.usageRights[lang]}</span>
          </div>
        </div>
      )}
    </div>
  );
};
