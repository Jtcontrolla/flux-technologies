import { Resend } from "resend";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const {
    full_name,
    from_email,
    reason_contact,
    currency,
    minBudget,
    maxBudget,
    message
  } = req.body;

  if (!full_name || !from_email || !message) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);

    const htmlMessage = `
      <h2>New Contact Form Submission</h2>
      <p><b>Full Name:</b> ${full_name}</p>
      <p><b>Email:</b> ${from_email}</p>
      <p><b>Reason for Contact:</b> ${reason_contact.join(", ")}</p>
      <p><b>Budget:</b> ${currency} ${minBudget.toLocaleString()} - ${maxBudget.toLocaleString()}</p>
      <p><b>Message:</b><br>${message}</p>
    `;

    await resend.emails.send({
      from: "Flux Creative Tech <noreply@fluxcreativetech.com>",
      to: "fluxcreativetech@gmail.com", // <-- replace with your receiving email
      subject: "New Contact Form Submission",
      html: htmlMessage,
    });

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ success: false, error: error.message });
  }
}


    