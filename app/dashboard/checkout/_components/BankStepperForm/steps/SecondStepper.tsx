import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SecondStepper() {
  return (
    <div className="min-h-35 my-0 md:my-5 min-w-30 flex justify-center items-center">
      <div className="space-y-4 w-full lg:max-w-1/2">
        <Label htmlFor="account-number">Cuenta bancaria</Label>
        <Input id="account-number" placeholder="000-000-000" />
      </div>
    </div>
  );
}
