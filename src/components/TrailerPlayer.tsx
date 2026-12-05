import React from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface TrailerPlayerProps {
  youtubeId?: string;
  title: string;
  officialChannelUrl: string;
  availabilityNote: string;
}

export const TrailerPlayer: React.FC<TrailerPlayerProps> = ({
  youtubeId,
  title,
  officialChannelUrl,
  availabilityNote,
}) => {
  const { t } = useApp();

  return (
    <div className="border border-white/10 bg-[#12141A] overflow-hidden">
      {youtubeId ? (
        <div className="aspect-video w-full bg-black">
          <iframe
            className="w-full h-full"
            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}`}
            title={title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <div className="aspect-video w-full flex flex-col items-center justify-center p-6 text-center bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12),transparent_65%),#0F1117]">
          <div className="w-12 h-12 rounded-full border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] mb-4">
            <Play className="w-5 h-5" aria-hidden="true" />
          </div>
          <h4 className="font-display text-lg text-[#F5F3EE] max-w-md">{title}</h4>
          <p className="mt-2 text-sm text-[#A8A29E] max-w-lg leading-relaxed">
            {availabilityNote}
          </p>
          <a
            href={officialChannelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#D4AF37] text-[#0B0C10] hover:bg-[#E5C158] transition-colors whitespace-nowrap"
          >
            <span>{t.detail.openOfficialChannel}</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      )}
      <div className="px-5 py-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-[#A8A29E]">
        <span>{t.detail.trailerDisclaimer}</span>
        <a
          href={officialChannelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#D4AF37] hover:text-[#E5C158] inline-flex items-center gap-1 whitespace-nowrap"
        >
          <span>YouTube</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};
