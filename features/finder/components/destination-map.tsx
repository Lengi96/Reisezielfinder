"use client";

import { useEffect } from "react";
import { CircleMarker, MapContainer, TileLayer, Tooltip, useMap } from "react-leaflet";

import type { DestinationMapPoint } from "@/lib/data/destinations/catalog";

function FitBounds({
  points,
}: {
  points: DestinationMapPoint[];
}) {
  const map = useMap();

  useEffect(() => {
    if (points.length === 0) {
      map.setView([30, 10], 2);
      return;
    }

    const bounds = points.map((point) => [point.latitude, point.longitude] as [number, number]);
    map.fitBounds(bounds, { padding: [36, 36], maxZoom: points.length === 1 ? 6 : 4 });
  }, [map, points]);

  return null;
}

export function DestinationMap({
  points,
  activeCountry,
  onCountrySelect,
}: {
  points: DestinationMapPoint[];
  activeCountry: string | null;
  onCountrySelect: (country: string | null) => void;
}) {
  return (
    <MapContainer center={[30, 10]} zoom={2} scrollWheelZoom={false} className="h-[340px] w-full rounded-[24px]">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FitBounds points={points} />
      {points.map((point) => {
        const active = activeCountry ? point.country === activeCountry : true;

        return (
          <CircleMarker
            key={point.slug}
            center={[point.latitude, point.longitude]}
            radius={active ? 9 : 6}
            pathOptions={{
              color: active ? "#0f566e" : "#6992a2",
              fillColor: active ? "#16708b" : "#b4ccd6",
              fillOpacity: active ? 0.92 : 0.5,
              weight: 2,
            }}
            eventHandlers={{
              click: () => onCountrySelect(activeCountry === point.country ? null : point.country),
            }}
          >
            <Tooltip direction="top" offset={[0, -8]} opacity={1}>
              <div className="space-y-0.5">
                <div className="text-xs font-semibold">{point.name}</div>
                <div className="text-[11px] text-slate-600">{point.country}</div>
              </div>
            </Tooltip>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
