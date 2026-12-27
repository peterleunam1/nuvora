"use client";

import { useState } from "react";
import { ArrowRight, Store, UserRound } from "lucide-react";

import { Button, Typography } from "@/components/atoms";
import { AccountTypeCard } from "./account-type-card";
import { AccountType } from "@/shared/types";

type RegisterTypeFormProps = {
  onContinue: (accountType: AccountType) => void;
};

export default function RegisterTypeForm({ onContinue }: RegisterTypeFormProps) {
  const [accountType, setAccountType] = useState<AccountType | null>(null);

  const handleContinue = () => {
    if (!accountType) return;

    onContinue(accountType);
  };

  return (
    <div className="w-full space-y-5">
      {/* Account types */}
      <div className="w-full space-y-3" role="radiogroup" aria-label="Tipo de cuenta">
        <AccountTypeCard
          id="account-business"
          name="accountType"
          value="business"
          title="Quiero gestionar mi negocio"
          description="Organiza tus ingresos y gastos, controla tus cuentas y lleva el seguimiento de tus clientes y sus deudas."
          badge="Para negocios y comerciantes"
          icon={<Store size={21} strokeWidth={1.8} />}
          checked={accountType === "business"}
          onChange={(value) => setAccountType(value as AccountType)}
        />

        <AccountTypeCard
          id="account-customer"
          name="accountType"
          value="customer"
          title="Quiero consultar mis deudas"
          description="Consulta cuánto debes en los negocios donde compras y revisa tus pagos y abonos."
          badge="Para clientes y compradores"
          icon={<UserRound size={21} strokeWidth={1.8} />}
          checked={accountType === "customer"}
          onChange={(value) => setAccountType(value as AccountType)}
        />
      </div>

      {/* Continue */}
      <Button
        type="button"
        variant="dark"
        disabled={!accountType}
        onClick={handleContinue}
        className="w-full justify-center rounded-full! py-3.5! disabled:cursor-not-allowed disabled:opacity-40"
      >
        Continuar
        <ArrowRight size={16} />
      </Button>
      <Typography variant="description" as="p" className="text-xs">
        Al continuar, podrás crear tu cuenta según el perfil seleccionado.
      </Typography>
    </div>
  );
}
