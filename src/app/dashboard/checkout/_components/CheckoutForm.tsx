import { DeliveryOptions } from "./DeliveryOptions";
import { PaymentDetails } from "./PaymentDetails";
import { ProductCard } from "@/components/shared/ProductCard";
import { OrderSummary } from "@/components/shared/OrderSummary";
import { UseFormReturn } from "react-hook-form";
import { CheckoutFormValues } from "@/src/lib/schemas";

interface CheckoutFormProps {
  form: UseFormReturn<CheckoutFormValues>;
}

export const CheckoutForm = ({ form }: CheckoutFormProps) => {
  return (
    // El <form> se manejará en page.tsx
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Columna Izquierda */}
      <div className="lg:col-span-2 space-y-8">
        <div>
          <h2 className="font-semibold text-lg mb-4">
            Información de Producto
          </h2>
          <ProductCard />
        </div>
        <DeliveryOptions />
      </div>

      {/* Columna Derecha (Resumen) */}
      <div className="space-y-8">
        <PaymentDetails form={form} />
        <OrderSummary />
      </div>
    </div>
  );
};