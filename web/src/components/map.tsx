"use client";
import dynamic from "next/dynamic";
import type { MapProps } from "./map-inner";
const MapInner = dynamic(() => import("./map-inner"), { ssr: false, loading: () => <div className="map-loading">Memuat peta…</div> });
export default function MapView(props: MapProps) { return <MapInner {...props} />; }

