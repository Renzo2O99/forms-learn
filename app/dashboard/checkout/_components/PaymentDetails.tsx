"use client";

import { useState } from "react";
import { FaCreditCard } from "react-icons/fa";
import { BsBank2 } from "react-icons/bs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup } from "@/components/ui/radio-group";
import BankStepperForm from "./BankStepperForm";
import CardPaymentStepperForm from "./CardPaymentStepperForm";
import { UseFormReturn } from "react-hook-form";
import { PaymentMethodOption } from "./PaymentMethodOption";

interface PaymentDetailsProps {
  form: UseFormReturn<any>;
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
          <CardPaymentStepperForm form={form} />
        ) : (
          <BankStepperForm form={form} />
        )}
      </CardContent>
    </Card>
  );
};