"use server";

import { validateContact } from "@/lib/contact";
import { getServiceClient } from "@/lib/supabase";

export type ContactState = {
  status: "idle" | "ok" | "error";
  errors?: Record<string, string>;
};

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const field = (k: string) => {
    const v = formData.get(k);
    return typeof v === "string" ? v : undefined;
  };
  const input = {
    name: field("name"),
    email: field("email"),
    message: field("message"),
    website: field("website"),
  };

  // Campo trappola compilato: finto successo, nessun salvataggio.
  if (input.website && input.website.trim() !== "") return { status: "ok" };

  const result = validateContact(input);
  if (!result.ok) return { status: "error", errors: result.errors };

  try {
    const client = getServiceClient();
    if (!client) return { status: "error", errors: { form: "Servizio momentaneamente non disponibile. Scrivi a info@liaruscica.it." } };
    const { error } = await client.from("lia_contact_messages").insert(result.data);
    if (error) throw error;
    return { status: "ok" };
  } catch {
    return { status: "error", errors: { form: "Non è stato possibile inviare il messaggio. Scrivi a info@liaruscica.it." } };
  }
}
