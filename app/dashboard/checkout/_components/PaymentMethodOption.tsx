import { Label } from "@/components/ui/label";
import { RadioGroupItem } from "@/components/ui/radio-group";

interface PaymentMethodOptionProps {
  id: string;
  icon: React.ReactNode;
  label: string;
}

export const PaymentMethodOption = ({ id, icon, label }: PaymentMethodOptionProps) => (
  <div>
    <RadioGroupItem value={id} id={id} className="peer sr-only" />
    <Label
      htmlFor={id}
      className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary cursor-pointer"
    >
      {icon}
      {label}
    </Label>
  </div>
);