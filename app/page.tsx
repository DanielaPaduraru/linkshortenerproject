import { auth } from "@clerk/nextjs/server";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";

export default async function Home() {
  const { userId } = await auth();
  if (userId) redirect("/dashboard");

  return (
    <div className="flex flex-1 items-center justify-center">
      <div className="flex items-center gap-3">
          <SignInButton mode="modal">
            <Button size="lg">
              Sign in
            </Button>
          </SignInButton>
          <SignUpButton mode="modal">
            <Button size="lg">
              Get started
            </Button>
          </SignUpButton>
      </div>
    </div>
  );
}
