import FormStepIndicator, { type FormStepStatus } from "../atoms/form-step-indicator";

export type FormStep = {
  label: string;
};

type FormStepperProps = {
  steps: FormStep[];
  currentStep: number;
};

export default function FormStepper({ steps, currentStep }: FormStepperProps) {
  return (
    <nav aria-label="Progreso del formulario" className="w-full">
      <ol className="flex w-full items-center">
        {steps.map((step, index) => {
          const number = index + 1;

          const status: FormStepStatus =
            number < currentStep ? "completed" : number === currentStep ? "active" : "pending";

          const isCompleted = number < currentStep;
          const hasNextStep = index < steps.length - 1;

          return (
            <li
              key={`${step.label}-${number}`}
              className={`flex min-w-0 items-center ${hasNextStep ? "flex-1" : "shrink-0"}`}
            >
              <FormStepIndicator number={number} label={step.label} status={status} />

              {hasNextStep && (
                <div
                  className={`mx-3 h-px min-w-4 flex-1 rounded-full transition-colors duration-500 ${
                    isCompleted ? "bg-[#0F3D3E]" : "bg-[#E5EAE7]"
                  }`}
                  aria-hidden="true"
                />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
