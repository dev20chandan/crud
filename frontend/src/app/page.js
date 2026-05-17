'use client';

import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { ArrowRight, Users, Shield, Zap } from 'lucide-react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function Home() {
  const router = useRouter();
  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token) {
      router.push('/dashboard');
    }
  }, [token, router]);

  return (
    <div className="min-h-screen bg-black text-white selection:bg-indigo-500/30">
      <Navbar />
      
      <main className="relative flex flex-col items-center justify-center px-6 pt-32 pb-20 text-center">
        {/* Hero Section */}
        <div className="max-w-4xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-indigo-400 backdrop-blur-md">
            <Zap className="h-4 w-4" />
            <span>v2.0 is now live</span>
          </div>
          
          <h1 className="bg-gradient-to-b from-white to-zinc-500 bg-clip-text text-6xl font-bold tracking-tight text-transparent sm:text-8xl">
            Manage your users with <span className="text-white">precision.</span>
          </h1>
          
          <p className="mx-auto mt-8 max-w-2xl text-lg text-zinc-400 sm:text-xl">
            The ultimate user management dashboard built with Next.js, Redux, and Express. 
            Clean, fast, and secure by default.
          </p>
          
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="group flex items-center gap-2 rounded-2xl bg-white px-8 py-4 text-sm font-bold text-black transition-all hover:scale-105 hover:bg-zinc-200 active:scale-95"
            >
              Get Started for Free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/login"
              className="rounded-2xl border border-white/10 bg-white/5 px-8 py-4 text-sm font-bold text-white transition-all hover:bg-white/10 active:scale-95"
            >
              Sign In
            </Link>
          </div>
        </div>

     
      </main>
    </div>
  );
}
