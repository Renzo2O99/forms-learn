import { useForm, FieldValues, UseFormProps, SubmitHandler, Resolver } from "react-hook-form";
import { useSubmitHandler } from "./useSubmitHandler";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

interface HandlerOptions {
  loadingTitle: string;
  successTitle: string;
  successMessage?: string;
  errorTitle: string;
}

type FormManagerOptions<T extends FieldValues> = {
  formConfig?: UseFormProps<T>;
  submissionConfig: HandlerOptions;
  schema?: z.ZodType<T, any, any>;
};

export const useFormManager = <T extends FieldValues>(
  submissionFn: (data: T) => Promise<any>,
  options: FormManagerOptions<T>
) => {
  const { formConfig, submissionConfig, schema } = options;

  const form = useForm<T>({
    ...formConfig,
    resolver: schema ? zodResolver(schema) as Resolver<T> : undefined,
  });

  const { createSubmitHandler, showFormErrorToast, ToastComponent } = useSubmitHandler();

  const onValid: SubmitHandler<T> = createSubmitHandler(submissionFn, submissionConfig);

  const onSubmit = form.handleSubmit(onValid, showFormErrorToast);

  return {
    ...form,
    onSubmit,
    ToastComponent,
  };
};