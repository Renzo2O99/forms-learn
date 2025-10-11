"use client";

import { useState } from "react";
import { FaDhl, FaFedex } from "react-icons/fa";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { cn } from "@/src/lib/utils";

export const DeliveryOptions = () => {
  const [delivery, setDelivery] = useState("fast");

  return (
    <div className="space-y-4">
      <h2 className="font-semibold text-lg">Información de Entrega</h2>
      <RadioGroup
        defaultValue="fast"
        onValueChange={(value) => setDelivery(value)}
        className="grid gap-4"
      >
        <Card className={cn(delivery === "fast" && "border-primary")}>
          <CardContent className="p-4">
            <Label
              htmlFor="fast"
              className="flex items-center gap-4 cursor-pointer"
            >
              <RadioGroupItem value="fast" id="fast" />
              <div className="space-y-1 flex-1">
                <p className="font-semibold text-sm">
                  $4.99 - Entrega rápida
                  <span className="bg-emerald-200 text-emerald-700 text-xs rounded-full px-2 py-1 font-medium ml-3">
                    Recomendado
                  </span>
                </p>
                <p className="text-xs text-muted-foreground">
                  Entrega en 2-4 días hábiles. Incluye seguimiento y
                  notificaciones.
                </p>
              </div>
              <FaFedex size={40} className="text-muted-foreground" />
            </Label>
          </CardContent>
        </Card>

        <Card className={cn(delivery === "free" && "border-primary")}>
          <CardContent className="p-4">
            <Label
              htmlFor="free"
              className="flex items-center gap-4 cursor-pointer"
            >
              <RadioGroupItem value="free" id="free" />
              <div className="space-y-1 flex-1">
                <p className="font-semibold text-sm">Entrega Gratis</p>
                <p className="text-xs text-muted-foreground">
                  Entrega en 5-7 días hábiles. Sin seguimiento.
                </p>
              </div>
              <FaDhl size={40} className="text-muted-foreground" />
            </Label>
          </CardContent>
        </Card>
      </RadioGroup>
    </div>
  );
};