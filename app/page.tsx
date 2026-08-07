import { auth } from "@clerk/nextjs/server";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LinkIcon, BarChart2Icon, ShieldCheckIcon, ZapIcon, GlobeIcon, CopyIcon } from "lucide-react";

const features = [
  {
    icon: LinkIcon,
    title: "Shorten Any URL",
    description: "Turn long, unwieldy URLs into clean, shareable short links in seconds.",
  },
  {
    icon: BarChart2Icon,
    title: "Track Clicks",
    description: "Get real-time analytics on how many times your links are clicked.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Secure & Reliable",
    description: "Your links are hosted on a fast, reliable infrastructure you can trust.",
  },
  {
    icon: ZapIcon,
    title: "Lightning Fast",
    description: "Sub-millisecond redirects ensure your audience never waits.",
  },
  {
    icon: GlobeIcon,
    title: "Custom Aliases",
    description: "Create memorable short links with your own custom slug.",
  },
  {
    icon: CopyIcon,
    title: "Easy Sharing",
    description: "Copy and share your shortened links anywhere with one click.",
  },
];

export default async function Home() {
  const { userId } = await auth();
  if (userId) redirect("/dashboard");

  return (
    <main className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="flex flex-1 flex-col items-center justify-center gap-6 px-4 py-24 text-center">
        <Badge variant="secondary" className="text-xs uppercase tracking-widest">
          Free to use
        </Badge>
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl">
          Short links,{" "}
          <span className="text-muted-foreground">big impact</span>
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          Create, manage, and track shortened URLs in one place. Share smarter with
          our fast and simple link shortener.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <SignUpButton mode="modal">
            <Button size="lg">Get started for free</Button>
          </SignUpButton>
          <SignInButton mode="modal">
            <Button size="lg" variant="outline">
              Sign in
            </Button>
          </SignInButton>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-border bg-muted/30 px-4 py-20">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-2 text-center text-2xl font-bold tracking-tight sm:text-3xl">
            Everything you need
          </h2>
          <p className="mb-12 text-center text-muted-foreground">
            A complete toolkit to create and manage your links.
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <Card key={title} className="bg-card/60 backdrop-blur-sm">
                <CardHeader>
                  <div className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                  <CardTitle>{title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border px-4 py-20 text-center">
        <h2 className="mb-4 text-2xl font-bold tracking-tight sm:text-3xl">
          Ready to shorten your first link?
        </h2>
        <p className="mb-8 text-muted-foreground">
          Sign up for free and start shortening links in under a minute.
        </p>
        <SignUpButton mode="modal">
          <Button size="lg">Create your free account</Button>
        </SignUpButton>
      </section>
    </main>
  );
}
