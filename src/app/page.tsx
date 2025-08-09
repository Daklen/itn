
'use client';

import React from 'react';
import { TutorCard } from '@/components/tutor-card';
import { tutors } from '@/lib/data';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { ListFilter, Search } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import {
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
  SidebarTitle,
  SidebarInset,
} from '@/components/ui/sidebar';

export default function Home() {
  const [priceRange, setPriceRange] = React.useState([250]);
  
  const subjects = Array.from(new Set(tutors.flatMap(t => t.subjects)));

  return (
    <SidebarProvider>
      <div className="relative flex min-h-screen">
        <Sidebar className="w-80 border-r" collapsible="icon" variant="sidebar">
          <SidebarContent className="p-4">
            <SidebarHeader className="p-0">
               <SidebarTitle className="text-2xl font-bold font-headline text-primary mb-4 flex items-center justify-between">
                <span>Filter Tutors</span>
                <SidebarTrigger className="md:hidden" />
               </SidebarTitle>
            </SidebarHeader>

            <SidebarGroup>
                <div className="space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold mb-3">Subject</h3>
                        <div className="relative">
                            <Input placeholder="Search subjects..." className="pl-9" />
                             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        </div>
                    </div>
                     <div>
                        <h3 className="text-lg font-semibold mb-4">Max Price</h3>
                        <div className="flex items-center justify-between text-sm">
                            <span>₪50</span>
                             <span className="font-bold text-primary">₪{priceRange[0]}</span>
                            <span>₪500+</span>
                        </div>
                        <Slider
                            defaultValue={priceRange}
                            onValueChange={setPriceRange}
                            max={500}
                            step={10}
                            className="my-3"
                        />
                    </div>
                </div>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        
        <SidebarInset>
           <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
             <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary tracking-tight">
                    Find Your Perfect Tutor
                  </h1>
                  <p className="mt-2 text-lg text-foreground/80">
                    Showing {tutors.length} available tutors
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="hidden md:flex items-center gap-2">
                    <Select defaultValue="rating">
                      <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rating">Popularity</SelectItem>
                        <SelectItem value="price-asc">Price: Low to High</SelectItem>
                        <SelectItem value="price-desc">Price: High to Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                   <SidebarTrigger className="hidden md:flex"/>
                   <Button variant="outline" className="md:hidden">
                       <ListFilter className="mr-2 h-4 w-4"/>
                       Filters
                   </Button>
                </div>
             </div>
      
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {tutors.map((tutor) => (
                <TutorCard key={tutor.id} tutor={tutor} />
              ))}
            </div>
          </div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
