import { mailtrap, sender } from "./src/mailtrap/mailtrap.js";


async function testEmail() {
  try {
    const response = await mailtrap.sendMail({
      from: sender,
      to: "any@example.com", // check Mailtrap inbox
      subject: "Test Email",
      html: "<p>Hello from Mailtrap!</p>",
    });

    console.log("✅ Email sent:", response);
  } catch (error) {
    console.error("❌ Email error:", error);
  }
}

testEmail();
