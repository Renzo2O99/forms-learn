"use client";

import { useState } from "react";
import { FaCreditCard } from "react-icons/fa";
import { BsBank2 } from "react-icons/bs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup } from "@/components/ui/radio-group";
import { UseFormReturn } from "react-hook-form";
import { PaymentMethodOption } from "./PaymentMethodOption";
import { Button } from "@/components/ui/button";
import PaymentStepperForm from "./PaymentStepperForm";
import { CheckoutFormValues } from "@/src/lib/schemas";

// Importa las configuraciones de los steppers
import { cardPaymentSteps, cardStepContents } from "./steps/card/card-steps.config";
import { bankSteps, bankStepContents } from "./steps/bank/bank-steps.config";

interface PaymentDetailsProps {
  form: UseFormReturn<CheckoutFormValues>;
}

export const PaymentDetails = ({ form }: PaymentDetailsProps) => {
  const [methodPayment, setMethodPayment] = useState("card");

  return (
    <Card>
      <CardHeader>
        <CardTitle>Detalles de Pago</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="email">Correo electrónico</Label>
          <Input id="email" type="email" placeholder="tu@correo.com" />
        </div>

        <div className="space-y-2">
          <Label>Seleccione método de pago</Label>
          <RadioGroup
            defaultValue="card"
            onValueChange={(value) => setMethodPayment(value)}
            className="grid grid-cols-1 @sm:grid-cols-2 gap-4"
          >
            <PaymentMethodOption
              id="card"
              label="Tarjeta"
              icon={<FaCreditCard className="mb-3 h-6 w-6" />}
            />
            <PaymentMethodOption
              id="bank"
              label="Cuenta Bancaria"
              icon={<BsBank2 className="mb-3 h-6 w-6" />}
            />
          </RadioGroup>
        </div>

        {methodPayment === "card" ? (
          <PaymentStepperForm
            form={form}
            steps={cardPaymentSteps}
            stepContents={cardStepContents}
            triggerButton={<Button variant="outline">Ingresar datos de tarjeta</Button>}
            onFinish={() => {
              console.table(form.getValues())
              alert("¡Pago con tarjeta finalizado!")
            }}
          />
        ) : (
          <PaymentStepperForm
            form={form}
            steps={bankSteps}
            stepContents={bankStepContents}
            triggerButton={<Button variant="outline">Ingresar datos</Button>}
            onFinish={() => {
              console.table(form.getValues())
              alert("¡Pago con cuenta bancaria finalizado!")
            }}
          />
        )}
      </CardContent>
    </Card>
  );
};