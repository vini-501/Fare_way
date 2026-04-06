'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, MapPin, ShieldCheck, Truck } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function Home() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const savedRole = localStorage.getItem('userRole');
    if (savedRole) {
      router.push(savedRole === 'user' ? '/dashboard' : '/driver-dashboard');
    }
  }, [router]);

  const selectRole = (role: 'user' | 'driver') => {
    localStorage.setItem('userRole', role);
    localStorage.setItem('userName', role === 'user' ? 'Your Name' : 'Driver Name');
    localStorage.setItem('userId', `${role}-${Math.random().toString(36).slice(2, 11)}`);

    router.push(role === 'user' ? '/dashboard' : '/driver-dashboard');
  };

  if (!mounted) return null;

  return (
    <main
      className="relative min-h-screen overflow-hidden bg-slate-950 text-white"
      style={{ backgroundImage: "url('/taxi_image_bg.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(249,115,22,0.32),transparent_34%),linear-gradient(110deg,rgba(2,6,23,0.9),rgba(2,6,23,0.72)_42%,rgba(2,6,23,0.88))]" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid w-full gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <section className="flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur-md">
              <ShieldCheck className="h-4 w-4 text-orange-300" />
              Trusted outstation rides, matched in minutes
            </div>

            <div className="max-w-2xl rounded-[2rem] border border-white/12 bg-black/30 p-6 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-8">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.32em] text-orange-300">
                FareWay
              </p>
              <h1 className="max-w-xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                Find the right ride for every trip beyond the city.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
                Travelers post their route once, trusted drivers compete with fair offers, and both sides get a
                faster path to confirmed outstation travel.
              </p>

              <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/80">
                <div className="rounded-full border border-white/12 bg-white/8 px-4 py-2 backdrop-blur-md">
                  Transparent bidding
                </div>
                <div className="rounded-full border border-white/12 bg-white/8 px-4 py-2 backdrop-blur-md">
                  Safer trip matching
                </div>
                <div className="rounded-full border border-white/12 bg-white/8 px-4 py-2 backdrop-blur-md">
                  Quick role-based dashboards
                </div>
              </div>
            </div>
          </section>

          <section className="flex items-center">
            <div className="grid w-full gap-4">
              <Card
                className="group cursor-pointer overflow-hidden rounded-[1.75rem] border border-white/12 bg-white/92 text-slate-900 shadow-2xl shadow-black/35 transition-all duration-300 hover:-translate-y-1 hover:border-orange-300/70"
                onClick={() => selectRole('user')}
              >
                <div className="p-7 sm:p-8">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-100 text-orange-600">
                      <MapPin className="h-7 w-7" />
                    </div>
                    <span className="rounded-full bg-orange-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-orange-700">
                      Traveler
                    </span>
                  </div>

                  <h2 className="text-2xl font-semibold">Post a trip</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Share your pickup, drop, date, and budget once and compare incoming bids from available drivers.
                  </p>

                  <div className="mt-6 space-y-3 text-sm text-slate-700">
                    <div className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-orange-500" />
                      Create outstation trip requests
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-orange-500" />
                      Review multiple competitive offers
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-orange-500" />
                      Select the best driver with confidence
                    </div>
                  </div>

                  <Button className="mt-8 w-full gap-2 bg-slate-950 text-white hover:bg-slate-800" size="lg">
                    I&apos;m a Traveler
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </div>
              </Card>

              <Card
                className="group cursor-pointer overflow-hidden rounded-[1.75rem] border border-white/12 bg-slate-950/78 text-white shadow-2xl shadow-black/35 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-orange-300/70"
                onClick={() => selectRole('driver')}
              >
                <div className="p-7 sm:p-8">
                  <div className="mb-5 flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-orange-300">
                      <Truck className="h-7 w-7" />
                    </div>
                    <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-orange-200">
                      Driver
                    </span>
                  </div>

                  <h2 className="text-2xl font-semibold">Bid on trips</h2>
                  <p className="mt-3 text-sm leading-6 text-white/70">
                    Browse active trip requests, submit pricing, and turn open routes into confirmed rides faster.
                  </p>

                  <div className="mt-6 space-y-3 text-sm text-white/80">
                    <div className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-orange-400" />
                      Explore traveler requests by route
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-orange-400" />
                      Send competitive bids in minutes
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="h-2 w-2 rounded-full bg-orange-400" />
                      Track accepted and pending offers
                    </div>
                  </div>

                  <Button className="mt-8 w-full gap-2 bg-orange-500 text-white hover:bg-orange-400" size="lg">
                    I&apos;m a Driver
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </div>
              </Card>

              <div className="rounded-[1.5rem] border border-white/12 bg-black/35 p-5 text-sm text-white/70 backdrop-blur-md">
                A lightweight marketplace for safer, clearer, and more affordable intercity travel coordination.
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
