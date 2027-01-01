import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle, CheckCircle2, Info, TriangleAlert } from "lucide-react";

type AlertVariant = "default" | "success" | "warning" | "destructive";

type AlertMessageProps = {
  title?: string;
  message: string;
  variant?: AlertVariant;
  className?: string;
};

const ALERT_CONFIG = {
  default: {
    icon: Info,
    title: "Información",
    container: "bg-[#EAF1EF]",
    iconClass: "text-[#0F3D3E]",
    titleClass: "text-[#0F3D3E]",
    descriptionClass: "text-[#52635E]",
  },
  success: {
    icon: CheckCircle2,
    title: "Operación exitosa",
    container: "bg-[#EAF5ED]",
    iconClass: "text-[#24804A]",
    titleClass: "text-[#245C3C]",
    descriptionClass: "text-[#426B50]",
  },
  warning: {
    icon: TriangleAlert,
    title: "Atención",
    container: "bg-[#FFF6E5]",
    iconClass: "text-[#B7791F]",
    titleClass: "text-[#805B16]",
    descriptionClass: "text-[#896D37]",
  },
  destructive: {
    icon: AlertCircle,
    title: "Ha ocurrido un error",
    container: "bg-[#FEF0F0]",
    iconClass: "text-red-600",
    titleClass: "text-red-800",
    descriptionClass: "text-red-700",
  },
} satisfies Record<
  AlertVariant,
  {
    icon: typeof Info;
    title: string;
    container: string;
    iconClass: string;
    titleClass: string;
    descriptionClass: string;
  }
>;

export default function AlertMessage({
  title,
  message,
  variant = "default",
  className,
}: AlertMessageProps) {
  const config = ALERT_CONFIG[variant];
  const Icon = config.icon;

  return (
    <Alert
      className={[
        "flex w-full items-start gap-3 rounded-xl border-0 p-3.5 shadow-none",
        config.container,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Icon
        size={18}
        strokeWidth={2}
        className={`shrink-0 ${config.iconClass}`}
        aria-hidden="true"
      />

      <div className="min-w-0 space-y-1">
        {title && (
          <AlertTitle className={`text-xs font-semibold ${config.titleClass}`}>{title}</AlertTitle>
        )}

        <AlertDescription className={`text-xs leading-relaxed ${config.descriptionClass}`}>
          {message}
        </AlertDescription>
      </div>
    </Alert>
  );
}
