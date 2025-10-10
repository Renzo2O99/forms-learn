import ConfirmationStep from "../ConfirmationStep";
import CardInfoStep from "./CardInfoStep";
import CardSecurityStep from "./CardSecurityStep";

export const cardPaymentSteps = [
  { id: "step-1", title: "Información de la Tarjeta", description: "Ingrese el nombre y número de su tarjeta." },
  { id: "step-2", title: "Detalles de Seguridad", description: "Ingrese la fecha de expiración y CVC." },
  { id: "step-3", title: "Confirmación", description: "Revise y confirme la información." }
];

export const cardStepContents = {
  "step-1": CardInfoStep,
  "step-2": CardSecurityStep,
  "step-3": ConfirmationStep,
};