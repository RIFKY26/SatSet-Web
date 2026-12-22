"use client";
import { useEffect, useRef } from "react";
import L from "leaflet";
import type { Point } from "@/lib/satset-api";
export type MapProps = { pickup?: Point | null; destination?: Point | null; driverProgress?: number; onPick?: (lat: number, lng: number) => void };
export default function MapInner({ pickup, destination, driverProgress, onPick }: MapProps) {
  const element = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const layer = useRef<L.LayerGroup | null>(null);
  const callback = useRef(onPick);
  useEffect(() => { callback.current = onPick; }, [onPick]);
  useEffect(() => {
    if (!element.current || map.current) return;
    const instance = L.map(element.current, { scrollWheelZoom: false }).setView([-6.183, 106.825], 13);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors', maxZoom: 19
    }).addTo(instance);
    instance.on("click", e => callback.current?.(e.latlng.lat, e.latlng.lng));
    map.current = instance; layer.current = L.layerGroup().addTo(instance);
    const observer = new ResizeObserver(() => instance.invalidateSize());
    observer.observe(element.current);
    return () => { observer.disconnect(); instance.remove(); map.current = null; layer.current = null; };
  }, []);
  useEffect(() => {
    const group = layer.current, instance = map.current;
    if (!group || !instance) return;
    group.clearLayers();
    const marker = (p: Point, label: string, cls: string) => {
      const icon = L.divIcon({ className: "map-pin " + cls, html: "<span>" + label + "</span>", iconSize: [34, 34], iconAnchor: [17, 17] });
      L.marker([p.lat, p.lng], { icon }).addTo(group);
    };
    if (pickup) marker(pickup, "A", "pickup-pin");
    if (destination) marker(destination, "B", "destination-pin");
    if (pickup && destination) {
      L.polyline([[pickup.lat, pickup.lng], [destination.lat, destination.lng]], { color: "#087b56", weight: 5, opacity: .85, dashArray: "9 7" }).addTo(group);
      if (driverProgress !== undefined) marker({ name: "Driver", lat: pickup.lat+(destination.lat-pickup.lat)*driverProgress, lng: pickup.lng+(destination.lng-pickup.lng)*driverProgress }, "D", "driver-pin");
      if (driverProgress === undefined) instance.fitBounds([[pickup.lat, pickup.lng], [destination.lat, destination.lng]], { padding: [45, 45], maxZoom: 15 });
    } else if (pickup || destination) {
      const p = pickup || destination!;
      instance.setView([p.lat, p.lng], 14);
    }
  }, [pickup, destination, driverProgress]);
  return <div ref={element} className="leaflet-map" aria-label="Peta lokasi jemput dan tujuan" />;
}

