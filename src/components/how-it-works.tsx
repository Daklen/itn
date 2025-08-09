import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Search, Calendar, BadgeCheck, MessageSquare, BookOpen, Star } from "lucide-react";

const features = [
    {
        icon: <Search className="w-8 h-8 text-accent" />,
        title: "Find Your Tutor",
        description: "Browse or search our network of expert tutors by subject, price, and availability."
    },
    {
        icon: <Calendar className="w-8 h-8 text-accent" />,
        title: "Book a Lesson",
        description: "Easily schedule a session at a time that works for both you and your tutor."
    },
    {
        icon: <BookOpen className="w-8 h-8 text-accent" />,
        title: "Start Learning",
        description: "Connect with your tutor via our virtual classroom and get personalized, one-on-one instruction."
    },
    {
        icon: <Star className="w-8 h-8 text-accent" />,
        title: "Leave Feedback",
        description: "Rate your session and leave a review to help other students and maintain our quality standards."
    }
]


export default function HowItWorks() {
    return (
        <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32 bg-background/50">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
                    <div className="space-y-2">
                        <BadgeCheck className="w-12 h-12 text-primary mx-auto" />
                        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline text-primary">How ITN Works</h2>
                        <p className="max-w-[900px] text-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                            Our platform is designed for a seamless and secure learning experience.
                        </p>
                    </div>
                </div>
                <div className="mx-auto grid items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-4">
                    {features.map((feature, index) => (
                         <div key={index} className="grid gap-1 text-center">
                            <div className="flex justify-center items-center mb-4">
                                <div className="rounded-full bg-primary/10 p-4">
                                    {feature.icon}
                                </div>
                            </div>
                            <h3 className="text-lg font-bold font-headline">{feature.title}</h3>
                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
