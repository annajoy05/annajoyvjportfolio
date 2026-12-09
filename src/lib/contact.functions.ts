import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact.schema";

// Public by design: anyone may send a message. Rows are written with server credentials,
// and no policy lets visitors read them back.
export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((data) => contactSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_submissions").insert(data);
    if (error) {
      console.error("contact_submissions insert failed", error.message);
      return { ok: false as const };
    }
    return { ok: true as const };
  });
