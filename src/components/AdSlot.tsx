import React, { useEffect } from 'react';
import { adsenseConfig, isAdPlacementActive, type AdPlacementKey } from '../config/adsense';

interface AdSlotProps {
  placement: AdPlacementKey;
  inspectLayout?: boolean;
  className?: string;
}

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

export const AdSlot: React.FC<AdSlotProps> = ({
  placement,
  inspectLayout = false,
  className = '',
}) => {
  const slot = adsenseConfig.slots[placement];
  const active = isAdPlacementActive(placement);

  useEffect(() => {
    if (!active) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // AdSense script not injected or blocked by browser privacy extension
    }
  }, [active, placement]);

  if (!active && !inspectLayout) {
    return (
      <div
        data-ad-placement={placement}
        data-ad-status="disabled-until-configured"
        className="sr-only"
        aria-hidden="true"
      />
    );
  }

  if (!active && inspectLayout) {
    return (
      <div
        className={`my-6 p-4 border border-dashed border-[#D4AF37]/40 bg-[#12141A] text-xs text-[#A8A29E] ${slot.minHeightClass} flex flex-col justify-center items-center text-center ${className}`}
      >
        <span className="font-medium text-[#E5C158]">{slot.label}</span>
        <span className="mt-1">
          Slot disabled until real Publisher ID and Ad Unit ID are configured in src/config/adsense.ts
        </span>
      </div>
    );
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`my-8 clear-both overflow-hidden flex justify-center ${slot.minHeightClass} ${className}`}
    >
      <ins
        className="adsbygoogle block w-full"
        data-ad-client={adsenseConfig.publisherId}
        data-ad-slot={slot.slotId}
        data-ad-format={slot.format}
        data-full-width-responsive="true"
      />
    </aside>
  );
};
