import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function CardInfoStep() {
  return (
    <div className="min-h-35 my-5 min-w-30 flex justify-center items-center">
      <div className="space-y-4 w-full lg:max-w-1/2">
        <div className="space-y-2">
          <Label htmlFor="card-name">Nombre en la tarjeta</Label>
          <Input id="card-name" placeholder="John Doe" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="card-number">Número de tarjeta</Label>
          <Input id="card-number" placeholder="0000 0000 0000 0000" />
        </div>
      </div>
    </div>
  );
}