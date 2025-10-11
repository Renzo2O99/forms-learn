"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckoutFormValues, checkoutSchema } from "@/lib/schemas";
import { CheckoutForm } from "@/features/checkout/components/CheckoutForm";

export default function CheckoutPage() {
  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: "",
      cardName: "",
      cardNumber: "",
      expirationDate: "",
      cvc: "",
      ownerName: "",
      accountNumber: "",
    }
  });
  const onSubmit = (data: CheckoutFormValues) => console.log(data);

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <CheckoutForm form={form} />
    </form>
  );
}