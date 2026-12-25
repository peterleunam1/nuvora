"use client"
import { useState, type FormEvent } from "react";
import { LockKeyhole, ArrowRight } from "lucide-react";
import { Button } from "@/components/atoms";
import { Input } from "@/components/molecules";


type ContactFormProps = {
  onSubmitEmail?: (email: string) => void;
};

export default function ContactForm({
  onSubmitEmail,
}: ContactFormProps) {
  const [email, setEmail] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const normalizedEmail = email.trim();

    if (!normalizedEmail) return;

    onSubmitEmail?.(normalizedEmail);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
        w-full rounded-[22px]
        border border-white
        bg-white p-6
        shadow-[0_16px_45px_rgba(15,61,62,0.07)]
        sm:p-8
      "
    >
      <Input
        id="contact-email"
        name="email"
        label="Correo electrónico"
        type="email"
        placeholder="Escribe tu correo electrónico"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      <Button
        type="submit"
        variant="dark"
        className="
          mt-3 w-full
          rounded-full!
          py-3.5!
          text-[11px]
        "
      >
        Quiero que me contacten
        <ArrowRight size={14} />
      </Button>

      <div className="mt-4 flex items-center gap-2">
        <LockKeyhole
          size={12}
          className="shrink-0 text-[#47766D]"
        />

        <span className="text-[10px] leading-relaxed text-[#89938F]">
          Respetamos tu privacidad. No compartiremos tu correo.
        </span>
      </div>
    </form>
  );
}
