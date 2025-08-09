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
import { Search } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold font-headline text-primary tracking-tight">
          Find Your Perfect Tech Tutor
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
          Connect with experienced IT professionals for one-on-one lessons tailored to your needs.
        </p>
      </div>

      <Card className="mb-12 shadow-lg">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div className="md:col-span-2">
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Subject
              </label>
              <Input id="subject" placeholder="e.g. React, Python, AWS..." className="text-base"/>
            </div>
            <div>
              <label
                htmlFor="price"
                className="block text-sm font-medium text-foreground mb-2"
              >
                Max Price
              </label>
              <Select>
                <SelectTrigger className="text-base">
                  <SelectValue placeholder="Any price" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="50">$50/hr</SelectItem>
                  <SelectItem value="75">$75/hr</SelectItem>
                  <SelectItem value="100">$100/hr</SelectItem>
                  <SelectItem value="101">Any Price</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
              <Search className="mr-2 h-5 w-5" /> Search
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {tutors.map((tutor) => (
          <TutorCard key={tutor.id} tutor={tutor} />
        ))}
      </div>
    </div>
  );
}
