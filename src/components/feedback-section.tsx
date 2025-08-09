"use client";

import type { Review } from "@/lib/data";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StarRating } from "./star-rating";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "./ui/form";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { useToast } from "@/hooks/use-toast";
import { UserCircle } from "lucide-react";

const feedbackFormSchema = z.object({
  rating: z.number().min(1, "Rating is required.").max(5),
  comment: z.string().min(10, "Comment must be at least 10 characters.").max(500, "Comment must be 500 characters or less."),
});

type FeedbackFormValues = z.infer<typeof feedbackFormSchema>;

export default function FeedbackSection({ reviews }: { reviews: Review[] }) {
  const { toast } = useToast();
  const form = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackFormSchema),
    defaultValues: {
      rating: 0,
      comment: "",
    },
  });

  function onSubmit(data: FeedbackFormValues) {
    console.log(data);
    toast({
      title: "Feedback Submitted!",
      description: "Thank you for your review. It has been submitted for approval.",
    });
    form.reset();
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Reviews & Ratings</CardTitle>
        <CardDescription>See what other students have to say.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="flex gap-4">
              <Avatar>
                <AvatarImage src={review.userAvatarUrl} data-ai-hint="person face" />
                <AvatarFallback><UserCircle /></AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-semibold">{review.userName}</p>
                  <StarRating rating={review.rating} iconSize={16} />
                </div>
                <p className="text-muted-foreground text-sm mt-1">{review.comment}</p>
              </div>
            </div>
          ))}
        </div>

        <Separator />

        <div>
          <h3 className="text-lg font-semibold font-headline mb-4">Leave a Review</h3>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="rating"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Rating</FormLabel>
                    <FormControl>
                      <StarRating rating={field.value} setRating={field.onChange} isEditable={true} iconSize={24}/>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="comment"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Comment</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Share your experience with this tutor..."
                        className="min-h-[100px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="bg-primary hover:bg-primary/90">Submit Review</Button>
            </form>
          </Form>
        </div>
      </CardContent>
    </Card>
  );
}
