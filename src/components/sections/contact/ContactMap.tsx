"use client";

import { useEffect, useRef, useState } from "react";
import { MAP_CENTER } from "@/lib/constants";
import "mapbox-gl/dist/mapbox-gl.css";

const MAPBOX_DARK_STYLE = "mapbox://styles/mapbox/dark-v11";
const ZOOM = 15;

export function ContactMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<unknown>(null);
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
    if (!token) {
      setError("Map token not configured");
      return;
    }

    let mounted = true;

    const init = async () => {
      try {
        const mapboxgl = (await import("mapbox-gl")).default;
        if (!containerRef.current || !mounted) return;

        mapboxgl.accessToken = token;
        const map = new mapboxgl.Map({
          container: containerRef.current,
          style: MAPBOX_DARK_STYLE,
          center: MAP_CENTER,
          zoom: ZOOM,
        });

        map.addControl(new mapboxgl.NavigationControl({ showCompass: false }), "top-right");

        const markerEl = document.createElement("div");
        markerEl.className = "contact-map-marker";
        markerEl.innerHTML = `
          <div style="
            width: 24px;
            height: 24px;
            background: #6366f1;
            border: 3px solid rgba(255,255,255,0.9);
            border-radius: 50%;
            box-shadow: 0 2px 10px rgba(99,102,241,0.5);
          "></div>
        `;

        new mapboxgl.Marker({ element: markerEl })
          .setLngLat(MAP_CENTER)
          .addTo(map);

        map.on("load", () => {
          if (mounted) setLoaded(true);
        });

        mapRef.current = map;
      } catch (e) {
        if (mounted) setError(e instanceof Error ? e.message : "Failed to load map");
      }
    };

    init();
    return () => {
      mounted = false;
      const m = mapRef.current as { remove: () => void } | null;
      if (m?.remove) m.remove();
      mapRef.current = null;
    };
  }, []);

  if (error) {
    return (
      <div className="rounded-2xl bg-[#161b22] border border-white/10 aspect-[4/3] flex items-center justify-center text-white/50 text-sm">
        {error}
      </div>
    );
  }

  return (
    <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-xl aspect-[4/3] bg-[#0D1117]">
      <div ref={containerRef} className="absolute inset-0 w-full h-full" />
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#0D1117]">
          <div className="w-8 h-8 border-2 border-indigo-500/50 border-t-indigo-400 rounded-full animate-spin" />
        </div>
      )}
    </div>
  );
}
