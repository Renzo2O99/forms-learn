import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export const CardPaymentForm = () => {
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="card-name">Nombre en la tarjeta</Label>
        <Input id="card-name" placeholder="John Doe" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="card-number">Número de tarjeta</Label>
        <Input id="card-number" placeholder="0000 0000 0000 0000" />
      </div>
      {/* --- INICIO DEL CAMBIO --- */}
      <div className="grid grid-cols-1 @sm:grid-cols-2 gap-4">
      {/* --- FIN DEL CAMBIO --- */}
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
};