'use client';

import React from 'react';
import Link from 'next/link';
import { TutorCard } from '@/components/tutor-card';
import { tutors } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { ArrowRight, BookOpen, CheckCircle, ShieldCheck } from 'lucide-react';
import HowItWorks from '@/components/how-it-works';

export default function Home() {
  const featuredTutors = tutors.slice(0, 4);

  return (
    <div className="flex flex-col min-h-dvh">
      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-20 md:py-32 lg:py-40 bg-primary text-primary-foreground">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
              <div className="flex flex-col justify-center space-y-4">
                <div className="space-y-2">
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                    Unlock Your Potential with the Perfect Tutor
                  </h1>
                  <p className="max-w-[600px] text-primary-foreground/80 md:text-xl">
                    ITN connects you with expert tutors across any subject. Math, music, languages, and more – find your ideal match and start learning today.
                  </p>
                </div>
                <div className="flex flex-col gap-2 min-[400px]:flex-row">
                  <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                    <Link href="/dashboard">
                      Find a Tutor
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="secondary" className="bg-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/30">
                     <Link href="/dashboard/tutor-application">
                      Become a Tutor
                    </Link>
                  </Button>
                </div>
              </div>
               <img
                src="https://placehold.co/600x400.png"
                width="600"
                height="400"
                alt="Hero"
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last"
                data-ai-hint="student learning"
              />
            </div>
          </div>
        </section>

        {/* Featured Tutors Section */}
        <section id="featured" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline text-primary">Featured Tutors</h2>
                <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Meet some of our top-rated tutors, ready to help you achieve your learning goals.
                </p>
              </div>
            </div>
            <div className="mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
              {featuredTutors.map((tutor) => (
                <TutorCard key={tutor.id} tutor={tutor} />
              ))}
            </div>
             <div className="text-center mt-12">
                <Button asChild size="lg" variant="outline">
                    <Link href="/dashboard">
                        View All Tutors
                        <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                </Button>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <HowItWorks />

      </main>
    </div>
  );
}
