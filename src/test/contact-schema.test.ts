import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact.schema";

const valid = { name: "Sam", email: "sam@example.com", subject: "Hello", message: "Let's build." };

describe("contact form rules", () => {
  it("accepts a complete message and trims it", () => {
    expect(contactSchema.parse({ ...valid, name: "  Sam  " }).name).toBe("Sam");
  });

  it("rejects a missing field or an invalid email", () => {
    expect(contactSchema.safeParse({ ...valid, message: "   " }).success).toBe(false);
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects an over-long message", () => {
    expect(contactSchema.safeParse({ ...valid, message: "a".repeat(2001) }).success).toBe(false);
  });
});
