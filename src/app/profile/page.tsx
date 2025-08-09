// This file can be deleted or repurposed for a user's public profile view.
// The main profile management will happen in the /dashboard route.
// For now, we'll keep it as a simple placeholder.

"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { UserCircle } from "lucide-react";

export default function ProfilePage() {

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold font-headline text-primary">
          User Profile
        </h1>
        <p className="text-muted-foreground mt-2">
          This is a public profile page. Edit your details in the dashboard.
        </p>
      </div>

        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">
                    Alex Doe
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="flex items-center space-x-6">
                <Avatar className="h-24 w-24">
                  <AvatarImage src="https://placehold.co/100x100.png" data-ai-hint="person face" />
                  <AvatarFallback>
                    <UserCircle className="h-12 w-12" />
                  </AvatarFallback>
                </Avatar>
                <div>
                    <h2 className="text-xl font-semibold">Aspiring Guitarist</h2>
                    <p className="text-muted-foreground">Student Member</p>
                </div>
                </div>
                <div>
                    <h3 className="font-semibold text-lg mb-2">About Me</h3>
                    <p>I'm a music student passionate about classic rock and looking to improve my skills on the acoustic guitar.</p>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}
