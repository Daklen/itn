import type { Tutor } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { StarRating } from './star-rating';

interface TutorCardProps {
  tutor: Tutor;
}

export function TutorCard({ tutor }: TutorCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 group">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={tutor.avatarUrl}
            alt={tutor.name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint="person teaching"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow flex flex-col">
        <p className="text-sm text-primary font-semibold mb-1">₪{tutor.pricePerHour}/hr</p>
        <CardTitle className="font-headline text-xl mb-2">{tutor.name}</CardTitle>
        <p className="text-sm text-muted-foreground mb-4 flex-grow">
          {tutor.headline}
        </p>
        <div className="flex flex-wrap gap-2">
          {tutor.subjects.slice(0, 3).map((subject) => (
            <Badge key={subject} variant="secondary">
              {subject}
            </Badge>
          ))}
          {tutor.subjects.length > 3 && (
            <Badge variant="secondary">+{tutor.subjects.length - 3}</Badge>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 flex justify-between items-center bg-muted/30">
        <div className="flex items-center gap-2">
          <StarRating rating={tutor.rating} iconSize={16} />
          <span className="text-xs text-muted-foreground">({tutor.reviewsCount} reviews)</span>
        </div>
        <Button asChild size="sm">
          <Link href={`/tutors/${tutor.id}`}>View Profile</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
