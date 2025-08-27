'use client';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="space-y-10">
      <section className="rounded-3xl p-10 bg-rudravya-gradient text-white">
        <h1 className="text-4xl font-bold">RUDRAVYA</h1>
        <p className="mt-2 text-lg opacity-90">
          Electronics & Robotics for makers: Arduino, ESP32, sensors, DIY kits, drone parts, more.
        </p>
        <div className="mt-6 flex gap-3">
          <Link href="/products" className="btn bg-white text-slate-900 hover:opacity-90">Shop Products</Link>
          <Link href="/login" className="btn btn-outline bg-transparent border-white text-white hover:bg-white/10">Login</Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Popular picks</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <a href="/products?q=Arduino" className="card p-6 hover:shadow-md">
            <h3 className="font-semibold">Arduino UNO R3</h3>
            <p className="text-sm text-slate-500">Classic dev board for learning & projects.</p>
          </a>
          <a href="/products?q=ESP32" className="card p-6 hover:shadow-md">
            <h3 className="font-semibold">ESP32 WROOM</h3>
            <p className="text-sm text-slate-500">Dual-core WiFi + Bluetooth powerhouse.</p>
          </a>
          <a href="/products?q=sensor" className="card p-6 hover:shadow-md">
            <h3 className="font-semibold">Sensors</h3>
            <p className="text-sm text-slate-500">Temperature, humidity, motion & more.</p>
          </a>
        </div>
      </section>
    </div>
  );
}
