import { useCallback, useState } from 'react';
import {
  APIProvider,
  APILoadingStatus,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import { ExternalLink, MapPin } from 'lucide-react';
import { COMPANY_PROFILE } from '../data/securityData';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

function OfficeMarkerWithInfo() {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  const handleMarkerClick = useCallback(() => {
    setInfoOpen((prev) => !prev);
  }, []);

  const handleClose = useCallback(() => {
    setInfoOpen(false);
  }, []);

  const directionsHref = `https://www.google.com/maps/search/?api=1&query=${COMPANY_PROFILE.mapCenter.lat},${COMPANY_PROFILE.mapCenter.lng}`;

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={COMPANY_PROFILE.mapCenter}
        onClick={handleMarkerClick}
        title={COMPANY_PROFILE.brandName}
      >
        <Pin background="#0B132B" borderColor="#D4AF37" glyphColor="#D4AF37" scale={1.15} />
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow anchor={marker} onCloseClick={handleClose} maxWidth={260}>
          <div className="p-1 text-[#0B132B] space-y-1.5">
            <p className="font-display text-sm font-semibold">{COMPANY_PROFILE.brandName}</p>
            <p className="text-xs text-[#475569] leading-snug">
              {COMPANY_PROFILE.addressPlaceholder}
            </p>
            <a
              href={directionsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B132B] hover:text-[#9A7409] underline underline-offset-2 pt-0.5"
            >
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function MapCanvas() {
  const status = useApiLoadingStatus();

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-[380px] lg:h-[420px] flex flex-col items-center justify-center bg-[#0B132B] text-white p-6 text-center">
        <MapPin className="w-7 h-7 text-[#D4AF37] mb-3" aria-hidden="true" />
        <p className="font-display text-base font-semibold">Interactive Map Unavailable</p>
        <p className="mt-1 text-xs text-[#CBD5E1] max-w-md">
          Unable to load the interactive Google Map right now. Please use our placeholder office details or contact us directly by phone or WhatsApp.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full h-[380px] lg:h-[420px]">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={COMPANY_PROFILE.mapCenter}
        defaultZoom={14}
        gestureHandling="cooperative"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="w-full h-full"
      >
        <OfficeMarkerWithInfo />
      </GoogleMap>
    </div>
  );
}

export function OfficeMap() {
  if (!MAPS_API_KEY) {
    return (
      <div className="w-full h-[380px] lg:h-[420px] rounded-xl border border-[#E2E8F0] bg-[#0B132B] text-white flex flex-col items-center justify-center p-6 text-center">
        <MapPin className="w-7 h-7 text-[#D4AF37] mb-3" aria-hidden="true" />
        <p className="font-display text-base font-semibold">Office Location Map</p>
        <p className="mt-1.5 text-xs text-[#CBD5E1] max-w-md">
          Configure <code className="font-mono text-[#D4AF37]">VITE_GOOGLE_MAPS_API_KEY</code> to display the interactive Google Maps office pin.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl overflow-hidden border border-[#E2E8F0] bg-[#0B132B]">
      <APIProvider apiKey={MAPS_API_KEY} libraries={['marker']} language="en">
        <MapCanvas />
      </APIProvider>
    </div>
  );
}
