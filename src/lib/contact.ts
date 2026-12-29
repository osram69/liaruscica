export type ContactInput = { name?: string; email?: string; message?: string; website?: string };
export type ContactData = { name: string; email: string; message: string };
export type ContactValidation =
  | { ok: true; data: ContactData }
  | { ok: false; errors: Record<string, string> };

const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]{2,}$/;

function clean(value: string | undefined): string {
  return (value ?? "")
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<[^>]*>/g, "")
    .replace(/[<>]/g, "")
    .trim();
}

export function validateContact(input: ContactInput): ContactValidation {
  const errors: Record<string, string> = {};

  if (input.website && input.website.trim() !== "") errors.website = "Campo non valido.";

  const name = clean(input.name);
  const email = (input.email ?? "").trim();
  const message = clean(input.message);

  if (name.length < 2 || name.length > 100) errors.name = "Inserisci il tuo nome (da 2 a 100 caratteri).";
  if (email.length > 254 || !EMAIL.test(email)) errors.email = "Inserisci un indirizzo email valido.";
  if (message.length < 10 || message.length > 2000)
    errors.message = "Il messaggio deve avere da 10 a 2000 caratteri.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, data: { name, email, message } };
}
