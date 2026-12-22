export type Service = "ride" | "send";
export const stages = ["SEARCHING_DRIVER", "DRIVER_ASSIGNED", "PICKING_UP", "ON_THE_WAY", "COMPLETED"] as const;
export type Stage = typeof stages[number];
export type Point = { name: string; lat: number; lng: number };
export type Booking = {
  service: Service; pickup: Point; destination: Point; distance: number; fare: number;
  discount: number; total: number; promo: string; payment: "Tunai" | "SatPay Demo"; notes: string;
  sender?: string; receiver?: string; phone?: string; goods?: string; weight?: number;
};
export type Order = Booking & { id: string; createdAt: number; updatedAt: number; stage: Stage;
  driver?: string; rating?: number; review?: string; auto: boolean; owner: string };
export type DemoState = { profile: { name: string; email: string }; signedIn: boolean;
  balance: number; orders: Order[]; driverOnline: boolean;
  notifications: { id: string; orderId: string; message: string; read: boolean; createdAt: number }[];
  accounts: { name: string; email: string }[] };
export const presets: Point[] = [
  { name: "Monas, Jakarta", lat: -6.1754, lng: 106.8272 },
  { name: "Bundaran HI, Jakarta", lat: -6.1951, lng: 106.8230 },
  { name: "Stasiun Gambir, Jakarta", lat: -6.1767, lng: 106.8307 },
  { name: "Gedung Sate, Bandung", lat: -6.9025, lng: 107.6188 },
  { name: "Alun-alun Bandung", lat: -6.9218, lng: 107.6071 },
  { name: "Stasiun Bandung", lat: -6.9142, lng: 107.6024 }
];
export const vouchers = [
  { code: "SATHEMAT", label: "Hemat 20%", percent: 20, max: 10000, min: 15000 },
  { code: "PAKET5", label: "Potongan 15%", percent: 15, max: 8000, min: 12000 }
];
export const money = (n: number) => "Rp" + Math.round(n).toLocaleString("id-ID");
export function distanceKm(a: Point, b: Point) {
  const r = Math.PI / 180, dLat = (b.lat-a.lat)*r, dLng = (b.lng-a.lng)*r;
  const h = Math.sin(dLat/2)**2 + Math.cos(a.lat*r)*Math.cos(b.lat*r)*Math.sin(dLng/2)**2;
  return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(h)));
}
export function estimate(service: Service, distance: number, weight = 1, code = "") {
  const fare = Math.round(((service === "ride" ? 8000 : 10000) + distance * (service === "ride" ? 2500 : 3000) + (service === "send" ? Math.max(0, weight-1)*2000 : 0))/500)*500;
  const voucher = vouchers.find(v => v.code === code.toUpperCase().trim() && fare >= v.min);
  const discount = voucher ? Math.min(voucher.max, Math.round(fare*voucher.percent/100)) : 0;
  return { fare, discount, total: fare-discount };
}
const key = "satset-demo-v1";
const initial = (): DemoState => ({ profile: { name: "Tamu SatSet", email: "" }, signedIn: false, balance: 100000, orders: [], driverOnline: false, notifications: [], accounts: [] });
export function readState(): DemoState {
  if (typeof window === "undefined") return initial();
  try { const raw = localStorage.getItem(key); return raw ? { ...initial(), ...JSON.parse(raw) } : initial(); }
  catch { return initial(); }
}
function writeState(state: DemoState) {
  localStorage.setItem(key, JSON.stringify(state));
  window.dispatchEvent(new Event("satset-change"));
}
function notify(state: DemoState, order: Order) {
  state.notifications.unshift({ id: crypto.randomUUID(), orderId: order.id, message: stageLabels[order.stage], read: false, createdAt: Date.now() });
  state.notifications = state.notifications.slice(0, 50);
}
export function readNotifications() {
  const state = readState();
  if (state.notifications.some(n => !n.read)) {
    state.notifications = state.notifications.map(n => ({ ...n, read: true }));
    writeState(state);
  }
}
export function subscribe(callback: () => void) {
  const storage = (e: StorageEvent) => { if (e.key === key || e.key === null) callback(); };
  window.addEventListener("storage", storage);
  window.addEventListener("satset-change", callback);
  return () => { window.removeEventListener("storage", storage); window.removeEventListener("satset-change", callback); };
}
export function createOrder(booking: Booking) {
  const state = readState();
  if (booking.payment === "SatPay Demo" && state.balance < booking.total) throw new Error("Saldo SatPay Demo tidak cukup.");
  if (booking.payment === "SatPay Demo") state.balance -= booking.total;
  const now = Date.now();
  const order: Order = { ...booking, id: "SS-" + crypto.randomUUID().slice(0, 8).toUpperCase(), createdAt: now, updatedAt: now,
    stage: "SEARCHING_DRIVER", auto: true, owner: state.profile.email || "guest" };
  state.orders.unshift(order); notify(state, order); writeState(state); return order;
}
export function updateOrder(id: string, update: (order: Order) => Order) {
  const state = readState(); state.orders = state.orders.map(o => {
    if (o.id !== id) return o;
    const next = update(o);
    if (next.stage !== o.stage) notify(state, next);
    return next;
  }); writeState(state);
}
export function advance(id: string, manual = true) {
  updateOrder(id, o => {
    const next = stages[stages.indexOf(o.stage)+1];
    return next ? { ...o, stage: next, driver: o.driver || "Andi Pratama", updatedAt: Date.now(), auto: manual ? false : o.auto } : o;
  });
}
export function tick() {
  const state = readState();
  if (state.driverOnline) return;
  const due = state.orders.filter(o => o.auto && o.stage !== "COMPLETED" && Date.now()-o.updatedAt >= 9000);
  if (due.length) {
    state.orders = state.orders.map(o => {
      if (!due.some(d => d.id === o.id)) return o;
      const next = stages[stages.indexOf(o.stage)+1];
      if (!next) return o;
      const updated = { ...o, stage: next, driver: "Andi Pratama", updatedAt: Date.now() };
      notify(state, updated); return updated;
    });
    writeState(state);
  }
}
export function setDriverOnline(online: boolean) { const s = readState(); s.driverOnline = online; writeState(s); }
export function registerDemo(name: string, email: string) {
  const s = readState(), normalized = email.trim().toLowerCase();
  if (s.accounts.some(a => a.email === normalized)) throw new Error("Email demo sudah terdaftar.");
  const account = { name: name.trim(), email: normalized };
  s.accounts.push(account); s.profile = account; s.signedIn = true; writeState(s);
}
export function loginDemo(email: string) {
  const s = readState(), account = s.accounts.find(a => a.email === email.trim().toLowerCase());
  if (!account) throw new Error("Email demo belum terdaftar. Silakan daftar terlebih dahulu.");
  s.profile = account; s.signedIn = true; writeState(s);
}
export function signOut() { const s = readState(); s.profile = initial().profile; s.signedIn = false; writeState(s); }
export function resetDemo() { writeState(initial()); }
export const stageLabels: Record<Stage, string> = {
  SEARCHING_DRIVER: "Mencari driver", DRIVER_ASSIGNED: "Driver ditemukan", PICKING_UP: "Menuju titik jemput",
  ON_THE_WAY: "Dalam perjalanan", COMPLETED: "Selesai"
};

