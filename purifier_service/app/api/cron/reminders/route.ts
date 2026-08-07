import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { sendServiceRemainderMessage } from "@/lib/whatsappTemplates/serviceRemainder";

export async function GET(request: NextRequest) {
  try {
    // 1. Verify authorization (optional Vercel Cron secret)
    const authHeader = request.headers.get("authorization");
    if (process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 2. Query customers due for reminder (reminder_date <= now AND reminder_sent = false)
    const now = new Date();
    
    const dueCustomers = await prisma.customer.findMany({
      where: {
        reminder_date: {
          lte: now,
        },
        reminder_sent: false,
      },
    });

    const results = [];

    // 3. Send WhatsApp reminder for each due customer
    for (const customer of dueCustomers) {
      if (!customer.next_service_date) continue;

      const formattedDate = formatDate(customer.next_service_date);

      const whatsappResult = await sendServiceRemainderMessage({
        CustomerName: customer.name,
        CustomerPhoneNumber: customer.phone_number,
        ServiceDate: formattedDate,
      });

      // Update customer so reminder is not sent twice
      await prisma.customer.update({
        where: { id: customer.id },
        data: { reminder_sent: true },
      });

      results.push({
        customerId: customer.id,
        name: customer.name,
        sent: true,
        whatsappResult,
      });
    }

    return NextResponse.json({
      success: true,
      processed: results.length,
      details: results,
    });
  } catch (error) {
    console.error("Cron error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal Server Error" },
      { status: 500 }
    );
  }
}
