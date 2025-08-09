import { tutors } from '@/lib/data';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { StarRating } from '@/components/star-rating';
import { Calendar, Clock, BookOpen } from 'lucide-react';
import FeedbackSection from '@/components/feedback-section';

export async function generateStaticParams() {
  return tutors.map((tutor) => ({
    id: tutor.id,
  }));
}

export default function TutorDetailPage({ params }: { params: { id:string } }) {
  const tutor = tutors.find((t) => t.id === params.id);

  if (!tutor) {
    notFound();
  }

  return (
    <div className="bg-muted/20">
        <div className="container mx-auto max-w-7xl py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
            <Card className="overflow-hidden">
                <CardContent className="p-0">
                <div className="flex flex-col md:flex-row">
                    <div className="md:w-1/3 relative min-h-[250px] md:min-h-0">
                    <Image src={tutor.avatarUrl} alt={tutor.name} layout="fill" objectFit="cover" data-ai-hint="person teaching" />
                    </div>
                    <div className="p-6 flex-1">
                    <h1 className="text-3xl font-bold font-headline text-primary">{tutor.name}</h1>
                    <p className="text-muted-foreground mt-1 mb-4">{tutor.headline}</p>
                    <div className="flex items-center gap-2 mb-4">
                        <StarRating rating={tutor.rating} iconSize={20} />
                        <span className="text-muted-foreground text-sm">({tutor.reviewsCount} reviews)</span>
                    </div>
                    <div className="flex items-center gap-2 text-lg font-semibold text-primary">
                        <span className="text-2xl">₪{tutor.pricePerHour}</span>
                        <span>/ hour</span>
                    </div>
                    </div>
                </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                <CardTitle className="font-headline text-2xl">About Me</CardTitle>
                </CardHeader>
                <CardContent>
                <p className="text-foreground/80 leading-relaxed">{tutor.bio}</p>
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                <CardTitle className="font-headline text-2xl flex items-center gap-2"><BookOpen className="h-6 w-6 text-primary"/> Subjects</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-3">
                {tutor.subjects.map(subject => (
                    <Badge key={subject} variant="default" className="text-base px-4 py-2 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20">
                    {subject}
                    </Badge>
                ))}
                </CardContent>
            </Card>

            <div className="lg:hidden">
                <FeedbackSection reviews={tutor.reviews} />
            </div>

            </div>

            <div className="lg:col-span-1 space-y-8">
                <Card className="shadow-lg">
                    <CardHeader>
                        <CardTitle className="font-headline text-2xl flex items-center gap-2"><Calendar className="h-6 w-6 text-primary" /> Book a Lesson</CardTitle>
                        <CardDescription>Time slots are in your local time.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {tutor.availability.map(day => (
                            <div key={day.day}>
                                <h4 className="font-semibold mb-2">{day.day}</h4>
                                <div className="flex flex-wrap gap-2">
                                    {day.slots.map(slot => (
                                        <Button key={slot} variant="outline" size="sm" className="flex items-center gap-2">
                                            <Clock className="h-4 w-4 text-muted-foreground" />
                                            {slot}
                                        </Button>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </Card>
                <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground text-lg font-bold shadow-lg">
                    Request Lesson
                </Button>
                <div className="hidden lg:block">
                <FeedbackSection reviews={tutor.reviews} />
                </div>
            </div>
        </div>
        </div>
    </div>
  );
}
