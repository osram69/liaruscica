"use server";

import { validateContact, type ContactInput } from "@/lib/contact";
import { getPublicClient } from "@/lib/supabase";

export type ContactState = {
  status: "idle" | "ok" | "error";
  errors?: Record<string, string>;
  /** Testo già scritto, da rimettere nel modulo quando l'invio non riesce. */
  values?: Pick<ContactInput, "name" | "email" | "message">;
};

export async function sendContact(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const field = (k: string) => {
    const v = formData.get(k);
    return typeof v === "string" ? v : undefined;
  };
  const values = { name: field("name"), email: field("email"), message: field("message") };
  const website = field("website");

  // Campo trappola compilato: finto successo, nessun salvataggio.
  if (website && website.trim() !== "") return { status: "ok" };

  const result = validateContact(values);
  if (!result.ok) return { status: "error", errors: result.errors, values };

  const failed: ContactState = {
    status: "error",
    errors: { form: "Il messaggio non è partito. Riprova, oppure scrivi a info@liaruscica.it." },
    values,
  };
  try {
    const client = getPublicClient();
    if (!client) return failed;
    const { error } = await client.from("lia_contact_messages").insert(result.data);
    if (error) {
      console.error("Messaggio non salvato:", error.code, error.message);
      return failed;
    }
    return { status: "ok" };
  } catch (e) {
    console.error("Messaggio non salvato:", e);
    return failed;
  }
}
