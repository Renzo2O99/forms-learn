import { FaArrowRight } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export const OrderSummary = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Resumen de la Orden</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Subtotal</span>
          <span>$30.00</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Descuento</span>
          <span>$0</span>
        </div>
        <Separator />
        <div className="flex justify-between font-semibold">
          <span>Total</span>
          <span>$30.00</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button type="submit" className="w-full">
          Pagar $30.00
          <FaArrowRight className="ml-2" size={14} />
        </Button>
      </CardFooter>
    </Card>
  );
};