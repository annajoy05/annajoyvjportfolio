import { contact } from "@/content/portfolio";

import type { ContactInput } from "./contact.schema";

const ENDPOINT = "https://api.web3forms.com/submit";

/**
 * Forwards a contact message to the owner's inbox through Web3Forms.
 * Runs in the browser: Web3Forms' free plan refuses requests made from a server.
 * Resolves false when no access key is set or the forward fails; it never throws.
 */
export async function forwardToInbox(input: ContactInput): Promise<boolean> {
  const accessKey = contact.web3formsAccessKey;
  if (!accessKey) return false;
  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey,
        from_name: `${input.name} (portfolio contact form)`,
        name: input.name,
        email: input.email,
        subject: input.subject,
        message: input.message,
      }),
    });
    if (!response.ok) return false;
    const result: unknown = await response.json();
    return typeof result === "object" && result !== null && "success" in result && result.success === true;
  } catch {
    return false;
  }
}
