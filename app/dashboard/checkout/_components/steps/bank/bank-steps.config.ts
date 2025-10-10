import AccountHolderStep from "./AccountHolderStep";
import AccountDetailsStep from "./AccountDetailsStep";
import ConfirmationStep from "../ConfirmationStep";

export const bankSteps = [
  { id: "step-1", title: "Información Personal", description: "Proporcione su nombre de propietario." },
  { id: "step-2", title: "Detalles de la Cuenta", description: "Proporcione el número de su cuenta bancaria." },
  { id: "step-3", title: "Confirmación", description: "Revise y confirme la información." }
];

export const bankStepContents = {
  "step-1": AccountHolderStep,
  "step-2": AccountDetailsStep,
  "step-3": ConfirmationStep,
};