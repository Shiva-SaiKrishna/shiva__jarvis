import { NextResponse } from "next/server";
import { sendMail, generateOrderConfirmationEmail } from "@/lib/mail";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { type, email, orderId, customerName, items, totalAmount } = body;

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    let subject = "Srinivasa Computers";
    let html = "";

    if (type === "order_confirmation") {
      subject = `Order Confirmation #${orderId.substring(0, 8).toUpperCase()}`;
      html = generateOrderConfirmationEmail(orderId, customerName, items, totalAmount);
    } else {
      return NextResponse.json({ error: "Invalid email type" }, { status: 400 });
    }

    const result = await sendMail({ to: email, subject, html });

    if (result.success) {
      return NextResponse.json({ success: true, messageId: result.messageId });
    } else {
      return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
    }
  } catch (error) {
    console.error("Email API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
