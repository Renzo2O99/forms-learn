import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function CardSecurityStep() {
  return (
    <div className="min-h-35 my-5 min-w-30 flex justify-center items-center">
      <div className="space-y-4 w-full lg:max-w-1/2">
            <div className="space-y-2">
                <Label htmlFor="expiration-date">Fecha de expiración</Label>
                <Input id="expiration-date" placeholder="MM/AA" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="cvc">CVC</Label>
                <Input id="cvc" placeholder="123" />
            </div>
        </div>
    </div>
  );
}
