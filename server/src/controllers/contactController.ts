import { Request, Response } from "express";
import { z } from "zod";
import { resend } from "../config/email.js";
import { Contact } from "../models/Contact.js";

// Validation schema
const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(100, "Name is too long"),
  email: z.string().email("Invalid email format"),
  subject: z.string().min(1, "Subject is required").max(200, "Subject is too long"),
  message: z.string().min(10, "Message must be at least 10 characters").max(1000, "Message is too long"),
  username: z.string().optional(), // Honeypot field
});

function escapeHTML(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#x27;")
    .replace(/\//g, "&#x2F;");
}

export async function submitContactForm(req: Request, res: Response) {
  try {
    const parseResult = contactSchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({ 
        error: "Validation failed", 
        details: parseResult.error.flatten().fieldErrors 
      });
    }

    const { name, email, subject, message, username } = parseResult.data;

    // 1. Honeypot check: If the hidden honeypot field is filled, treat it as spam.
    // Return a fake 200 OK success response to trick bots, but don't perform operations.
    if (username && username.trim() !== "") {
      console.log("Spam detected via honeypot field.");
      return res.status(200).json({ success: true, message: "Message sent successfully" });
    }

    // 2. Sanitize inputs to prevent XSS
    const cleanName = escapeHTML(name.trim());
    const cleanEmail = email.trim(); // Emails shouldn't contain HTML tags generally, but Zod verified it's a valid email format.
    const cleanSubject = escapeHTML(subject.trim());
    const cleanMessage = escapeHTML(message.trim());

    // 3. Save message to MongoDB database (if connected)
    try {
      if (Contact.db.readyState === 1) {
        const newContact = new Contact({
          name: cleanName,
          email: cleanEmail,
          subject: cleanSubject,
          message: cleanMessage,
        });
        await newContact.save();
        console.log("Contact message saved to MongoDB.");
      }
    } catch (dbErr) {
      // Log database save failures but don't block email delivery
      console.error("Database save failed:", dbErr);
    }

    const receiverEmail = process.env.RECEIVER_EMAIL || "anudeepmasura@gmail.com";

    // 4. Send Email Notification to Owner (with Reply-To)
    const emailToOwner = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>", // default sender for Resend free tier unless domain is verified
      to: receiverEmail,
      subject: `Portfolio Contact - ${cleanSubject}`,
      reply_to: cleanEmail, // allows direct reply from Gmail client
      text: `
New Portfolio Contact

Name:
${cleanName}

Email:
${cleanEmail}

Subject:
${cleanSubject}

Message:
${cleanMessage}
      `.trim(),
      html: `
        <div style="font-family: sans-serif; padding: 20px; line-height: 1.6; max-width: 600px;">
          <h2 style="color: #8B5CF6; border-bottom: 1px solid #ddd; padding-bottom: 10px;">New Portfolio Contact</h2>
          <p><strong>Name:</strong> ${cleanName}</p>
          <p><strong>Email:</strong> <a href="mailto:${cleanEmail}">${cleanEmail}</a></p>
          <p><strong>Subject:</strong> ${cleanSubject}</p>
          <div style="background: #f9f9f9; padding: 15px; border-radius: 8px; margin-top: 15px; border-left: 4px solid #8B5CF6;">
            <strong>Message:</strong><br/>
            ${cleanMessage.replace(/\n/g, "<br/>")}
          </div>
        </div>
      `,
    });

    if (emailToOwner.error) {
      console.error("Resend owner notification failed:", emailToOwner.error);
      throw new Error("Owner email notification failed");
    }

    // 5. Send Auto-Response Confirmation Email to Visitor
    const autoResponse = await resend.emails.send({
      from: "Anudeep Masura <onboarding@resend.dev>",
      to: cleanEmail,
      subject: "Thanks for reaching out!",
      text: `
Hi ${cleanName},

Thank you for contacting me through my portfolio.

I have received your message and will get back to you as soon as possible.

Best Regards,

Anudeep Masura

React Native Developer
Full Stack Developer
AI Engineer
      `.trim(),
      html: `
        <div style="font-family: sans-serif; padding: 20px; line-height: 1.6; max-width: 600px; color: #333;">
          <p>Hi ${cleanName},</p>
          <p>Thank you for contacting me through my portfolio.</p>
          <p>I have received your message and will get back to you as soon as possible.</p>
          <br/>
          <p>Best Regards,</p>
          <p><strong>Anudeep Masura</strong></p>
          <p style="color: #666; font-size: 13px; margin: 0;">React Native Developer</p>
          <p style="color: #666; font-size: 13px; margin: 0;">Full Stack Developer</p>
          <p style="color: #666; font-size: 13px; margin: 0;">AI Engineer</p>
        </div>
      `,
    });

    if (autoResponse.error) {
      console.error("Resend auto-response failed:", autoResponse.error);
      // We don't throw an error here, since the owner email succeeded.
    }

    return res.status(200).json({ success: true, message: "Message sent successfully" });
  } catch (error) {
    console.error("Contact form error:", error);
    return res.status(500).json({ error: "Unable to send message. Please try again later." });
  }
}
