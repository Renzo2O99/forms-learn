import { useState, useCallback } from "react";
import { Eye, EyeOff } from "lucide-react";

export const usePasswordToggle = () => {
  const [showPassword, setShowPassword] = useState(false);
  const togglePasswordVisibility = useCallback(() => setShowPassword(prev => !prev), []);

  const inputType = showPassword ? "text" : "password";

  const PasswordToggleIcon = useCallback(({ disabled }: { disabled: boolean }) => (
    <button
      type="button"
      onClick={togglePasswordVisibility}
      className="absolute inset-y-0 right-0 flex items-center pr-3 group cursor-pointer"
      disabled={disabled}
    >
      {showPassword ? (
        <EyeOff className="h-5 w-5 text-gray-400 transition-opacity group-disabled:opacity-25" />
      ) : (
        <Eye className="h-5 w-5 text-gray-400 transition-opacity group-disabled:opacity-25" />
      )}
    </button>
  ), [showPassword, togglePasswordVisibility]);

  return { inputType, PasswordToggleIcon };
};
