"use client";

import { SignupForm } from "@/components/auth/forms/SignupForm";

export default function Page() {
  return (
    <main className="bg-background min-h-svh flex mx-auto gap-6 items-center p-6 md:p-10">
      <div className="w-full max-w-sm">
      <SignupForm />
      </div>
    </main>
  );
}
