"use client";

import { CheckoutForm } from "./_components/CheckoutForm";
// Importaciones para React Hook Form (próximo paso)
import { useForm } from "react-hook-form";
// import { Form } from "@/components/ui/form";

export default function CheckoutPage() {
  const form = useForm();
  const onSubmit = (data: any) => console.log(data);

  return (
    // <Form {...form}>
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <CheckoutForm form={form} />
    </form>
    // </Form>
  );
}