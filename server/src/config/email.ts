import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;

if (!apiKey) {
  console.warn("WARNING: RESEND_API_KEY is not defined. Email delivery will fail.");
}

export const resend = new Resend(apiKey || "re_placeholder_key");
