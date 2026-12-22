import { Bike, Package, MapPin, ArrowUpRight } from "lucide-react";
export function BrandMark() {
  return <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 40 40" fill="none"><path d="M9 22 20 8h10l-9 12h10L18 33H8l10-11H9Z" fill="currentColor"/></svg></span>;
}
export function ServiceIcon({ service }: { service: "ride" | "send" }) {
  return service === "ride" ? <Bike strokeWidth={1.7}/> : <Package strokeWidth={1.7}/>;
}
export function HeroArt() {
  return <div className="hero-art" aria-hidden="true">
    <svg className="art-map" viewBox="0 0 420 245" preserveAspectRatio="xMidYMid slice">
      <rect width="420" height="245" fill="#dcefe3"/>
      <g fill="#c8e4d3" stroke="#bddcc9" strokeWidth="1">
        <path d="M0 8 80 0 95 39 32 66 0 50Z"/><path d="m111 0 60 0 20 40-62 21Z"/><path d="m224 0 74 0-10 42-54 20Z"/>
        <path d="m326 0 94 0v51l-72 15Z"/><path d="m0 94 48-13 24 51-72 30Z"/>
        <path d="m87 74 76-18 20 55-70 24Z"/><path d="m203 77 75-24 20 52-81 27Z"/>
        <path d="m318 83 102-19v54l-87 23Z"/><path d="m8 180 73-30 23 57-70 38H0Z"/>
        <path d="m119 157 73-28 23 59-70 34Z"/><path d="m244 153 63-30 23 54-72 36Z"/>
        <path d="m351 153 69-17v64l-43 20Z"/>
      </g>
      <g fill="none" stroke="#f6fbf5" strokeWidth="12" strokeLinejoin="round">
        <path d="M-10 82 95 52 190 26 276 -5"/><path d="M-10 174 92 139 196 102 303 67 430 49"/>
        <path d="M14 252 112 221 226 183 327 139 430 113"/>
        <path d="m72 -8 30 73 33 82 41 111"/><path d="m183 -10 27 76 33 80 40 108"/>
        <path d="m293 -10 20 72 38 84 48 105"/>
      </g>
      <path d="M71 174 111 158 182 131 209 76 265 56 325 47" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M71 174 111 158 182 131 209 76 265 56 325 47" fill="none" stroke="#11805a" strokeWidth="5" strokeLinecap="round" strokeDasharray="7 6" strokeLinejoin="round"/>
      <circle cx="71" cy="174" r="10" fill="#fff" stroke="#11805a" strokeWidth="4"/>
      <g transform="translate(325 47)"><path d="M0 0C-4-8-17-19-17-31a17 17 0 1 1 34 0C17-19 4-8 0 0Z" fill="#087b56" stroke="white" strokeWidth="3"/><circle cy="-31" r="6" fill="#d8f6a5"/></g>
    </svg>
    <div className="art-vehicle"><Bike size={36} strokeWidth={2.2}/></div>
    <div className="art-tag"><span className="live-dot"/> Driver terdekat</div>
    <div className="art-location"><MapPin size={15}/> Jakarta</div>
  </div>;
}
export function ExternalArrow() { return <ArrowUpRight size={16}/>; }

