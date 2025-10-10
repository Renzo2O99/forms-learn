import { GalleryVerticalEnd } from "lucide-react";
import { FieldDescription } from "@/components/ui/field";

export function AuthHeader() {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <a
        href="#"
        className="flex flex-col items-center gap-2 font-medium"
      >
        <div className="flex size-8 items-center justify-center rounded-md">
          <GalleryVerticalEnd className="size-6" />
        </div>
        <span className="sr-only">Acme Inc.</span>
      </a>
      <h1 className="text-xl font-bold">Welcome to Acme Inc.</h1>
      <FieldDescription>
        Already have an account? <a href="#">Sign in</a>
      </FieldDescription>
    </div>
  );
}
