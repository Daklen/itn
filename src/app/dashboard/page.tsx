import { TutorCard } from "@/components/tutor-card";
import { tutors } from "@/lib/data";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export default function DashboardPage() {
  // This page would be personalized based on user role and preferences
  // For now, it's a general tutor search page.
  return (
    <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-4xl font-bold font-headline text-primary mb-2">
          Find Your Tutor
        </h1>
        <p className="text-lg text-muted-foreground">
          Search for tutors by subject, price, and more.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8 items-end p-6 bg-card rounded-lg border shadow-sm">
        <div className="md:col-span-2">
            <label htmlFor="search" className="block text-sm font-medium text-foreground mb-2">Search by keyword</label>
            <div className="relative">
                 <Input id="search" placeholder="e.g. Algebra, Guitar, React..." className="pl-10" />
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
        </div>
        <div>
             <label htmlFor="sort" className="block text-sm font-medium text-foreground mb-2">Sort by</label>
             <Select defaultValue="rating">
                <SelectTrigger id="sort" className="w-full">
                    <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="rating">Popularity</SelectItem>
                    <SelectItem value="price-asc">Price: Low to High</SelectItem>
                    <SelectItem value="price-desc">Price: High to Low</SelectItem>
                </SelectContent>
            </Select>
        </div>
        <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">Search</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {tutors.map((tutor) => (
          <TutorCard key={tutor.id} tutor={tutor} />
        ))}
      </div>
    </div>
  );
}
