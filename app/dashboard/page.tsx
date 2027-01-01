import { createClient } from "@/infrastructure/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return <p>No hay una sesión autenticada.</p>;
  }

  return (
    <main>
      <h1>¡Bienvenido a Nuvora!</h1>
      <p>Correo: {user.email}</p>
      <p>Usuario: {user.id}</p>
      <p>Correo confirmado: {user.email_confirmed_at ? "Sí" : "No"}</p>
    </main>
  );
}
