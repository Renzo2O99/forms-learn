"use client";

import { CheckoutForm } from "./_components/CheckoutForm";
// Importaciones para React Hook Form (próximo paso)
// import { useForm } from "react-hook-form";
// import { Form } from "@/components/ui/form";

export default function CheckoutPage() {
  // Aquí es donde inicializarás tu formulario
  // const form = useForm();
  // const onSubmit = (data) => console.log(data);

  return (
    // <Form {...form}>
    //   <form onSubmit={form.handleSubmit(onSubmit)}>
    <CheckoutForm />
    //   </form>
    // </Form>
  );
}