"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Upload } from "lucide-react";

const applicationSchema = z.object({
  subjects: z.string().min(1, "Please list the subjects you want to teach."),
  bio: z.string().min(50, "Bio must be at least 50 characters."),
  experience: z.string().min(50, "Experience summary must be at least 50 characters."),
  certificate: z.any().refine(file => file?.length == 1, "Certificate is required."),
  idPhoto: z.any().refine(file => file?.length == 1, "ID Photo is required."),
  agreedToTerms: z.literal<boolean>(true, {
    errorMap: () => ({ message: "You must agree to the terms and conditions" }),
  }),
});

type ApplicationFormValues = z.infer<typeof applicationSchema>;

export default function TutorApplicationPage() {
  const { toast } = useToast();
  const form = useForm<ApplicationFormValues>({
    resolver: zodResolver(applicationSchema),
  });

  function onSubmit(data: ApplicationFormValues) {
    // Placeholder for application submission
    // Here you would handle file uploads and save the application to the database
    console.log("Application data:", data);
    toast({
      title: "Application Submitted!",
      description: "We will review your application and get back to you within 5-7 business days.",
    });
    form.reset();
  }

  const certificateRef = form.register("certificate");
  const idPhotoRef = form.register("idPhoto");

  return (
    <div className="container mx-auto max-w-2xl py-12">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl font-headline">Become a Tutor</CardTitle>
          <CardDescription>
            Complete the application below to start your journey as an ITN tutor.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="subjects"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subjects You Want to Teach</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Calculus, Guitar, Creative Writing" {...field} />
                    </FormControl>
                    <FormDescription>
                      Separate subjects with a comma.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="bio"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Bio</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Tell us about yourself, your teaching style, and what makes you a great tutor."
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="experience"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Experience & Qualifications</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Summarize your experience and list your relevant qualifications."
                        className="min-h-[120px]"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-4">
                 <h3 className="font-medium">Document Upload</h3>
                 <FormField
                    control={form.control}
                    name="certificate"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Proof of Qualification</FormLabel>
                        <FormDescription>
                            Upload your Bagrut, university transcript, or other relevant certificate.
                        </FormDescription>
                        <FormControl>
                            <Input type="file" {...certificateRef} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                 <FormField
                    control={form.control}
                    name="idPhoto"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>ID Photo</FormLabel>
                         <FormDescription>
                            Please upload a clear photo of your official ID for verification.
                        </FormDescription>
                        <FormControl>
                           <Input type="file" {...idPhotoRef}/>
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>
              
              <FormField
                control={form.control}
                name="agreedToTerms"
                render={({ field }) => (
                  <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>
                        I agree to the terms and conditions
                      </FormLabel>
                       <FormDescription>
                        You agree to our platform's policies and quality standards.
                      </FormDescription>
                    </div>
                  </FormItem>
                )}
              />

              <Button type="submit" size="lg" className="w-full">
                Submit Application
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
