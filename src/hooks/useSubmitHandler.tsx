import { useToast } from "./useToast";
import { FieldValues } from "react-hook-form";

interface HandlerOptions {
  loadingTitle: string;
  successTitle: string;
  successMessage?: string;
  errorTitle: string;
}

export const useSubmitHandler = () => {
  const { showToast, showFormErrorToast, ToastComponent } = useToast();

  const createSubmitHandler = <T extends FieldValues>(
    submissionFn: (data: T) => Promise<any>,
    options: HandlerOptions
  ) => {
    return async (data: T) => {
      showToast({ title: options.loadingTitle, type: "loading" });
      try {
        await submissionFn(data);
        showToast({
          title: options.successTitle,
          message: options.successMessage,
          type: "success",
        });
      } catch (error: any) {
        showToast({
          title: options.errorTitle,
          message: error.message || "Ocurrió un error inesperado.",
          type: "error",
        });
      }
    };
  };

  return { createSubmitHandler, showFormErrorToast, ToastComponent };
};
