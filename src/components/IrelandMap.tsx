import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { getAllCounties } from "../lib/locations";

interface IrelandMapProps {
  onLocationClick?: (id: string) => void;
  highlightFrom?: string;
  highlightTo?: string;
  className?: string;
}

const IRELAND_CENTER: [number, number] = [-7.6, 53.4];
const IRELAND_ZOOM = 6.2;

const MUTED_STYLE: maplibregl.StyleSpecification = {
  version: 8,
  sources: {
    osm: {
      type: "raster",
      tiles: [
        "https://a.tile.openstreetmap.org/{z}/{x}/{y}.png",
        "https://b.tile.openstreetmap.org/{z}/{x}/{y}.png",
      ],
      tileSize: 256,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    },
  },
  layers: [
    {
      id: "osm-tiles",
      type: "raster",
      source: "osm",
      paint: {
        "raster-saturation": -0.85,
        "raster-brightness-min": 0.0,
        "raster-brightness-max": 0.35,
        "raster-contrast": 0.1,
      },
    },
  ],
};

function IrelandMap({
  onLocationClick,
  highlightFrom,
  highlightTo,
  className,
}: IrelandMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: MUTED_STYLE,
      center: IRELAND_CENTER,
      zoom: IRELAND_ZOOM,
      maxBounds: [
        [-12, 50.5],
        [-4, 56],
      ],
      attributionControl: false,
    });

    map.addControl(
      new maplibregl.AttributionControl({ compact: true }),
      "bottom-right",
    );

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Add location markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const addMarkers = () => {
      // Clear existing
      markersRef.current.forEach((m) => m.remove());
      markersRef.current = [];

      const allCounties = getAllCounties();

      allCounties.forEach((loc) => {
        const isFrom = loc.id === highlightFrom;
        const isTo = loc.id === highlightTo;
        const isHighlighted = isFrom || isTo;

        const el = document.createElement("div");
        el.style.width = isHighlighted ? "14px" : "8px";
        el.style.height = isHighlighted ? "14px" : "8px";
        el.style.borderRadius = "50%";
        el.style.cursor = "pointer";
        el.style.transition = "all 0.2s ease";

        if (isFrom) {
          el.style.backgroundColor = "#6ee7b7";
          el.style.boxShadow =
            "0 0 0 3px rgba(110,231,183,0.3), 0 0 12px rgba(110,231,183,0.2)";
        } else if (isTo) {
          el.style.backgroundColor = "#c4b5fd";
          el.style.boxShadow =
            "0 0 0 3px rgba(196,181,253,0.3), 0 0 12px rgba(196,181,253,0.2)";
        } else {
          el.style.backgroundColor = "#52525b";
          el.style.opacity = "0.5";
        }

        el.addEventListener("mouseenter", () => {
          if (!isHighlighted) {
            el.style.opacity = "0.8";
            el.style.transform = "scale(1.5)";
          }
        });
        el.addEventListener("mouseleave", () => {
          if (!isHighlighted) {
            el.style.opacity = "0.4";
            el.style.transform = "scale(1)";
          }
        });

        if (onLocationClick) {
          el.addEventListener("click", () => onLocationClick(loc.id));
        }

        const popup = new maplibregl.Popup({
          offset: 12,
          closeButton: false,
          closeOnClick: false,
          className: "location-popup",
        }).setHTML(
          `<span style="font-family:Inter,sans-serif;font-size:12px;">${loc.name}</span>`,
        );

        const marker = new maplibregl.Marker({ element: el })
          .setLngLat([loc.lng, loc.lat])
          .setPopup(popup)
          .addTo(map);

        el.addEventListener("mouseenter", () => popup.addTo(map));
        el.addEventListener("mouseleave", () => popup.remove());

        markersRef.current.push(marker);
      });
    };

    if (map.loaded()) {
      addMarkers();
    } else {
      map.on("load", addMarkers);
    }
  }, [highlightFrom, highlightTo, onLocationClick]);

  return (
    <div
      ref={containerRef}
      className={`w-full h-full rounded-2xl overflow-hidden ${className ?? ""}`}
    />
  );
}

export default IrelandMap;
