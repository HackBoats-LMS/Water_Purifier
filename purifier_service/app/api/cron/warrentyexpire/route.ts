import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { formatDate } from "@/lib/utils";
import { sendWarrentySendMessage } from "@/lib/whatsappTemplates/warrantyExpire";
export async function GET(request:NextRequest){
    try {
        const authHeader = request.headers.get("authorization");
        if(process.env.CRON_SECRET && authHeader !== `Bearer ${process.env.CRON_SECRET}`){
            return NextResponse.json(
                {error:"Unauthorized"},
                {status:401}
            )
        }

        const now = new Date();

        const warrentyExpire = await prisma.customer.findMany({
            where: {
                warranty_expiry_date: {
                    lte: now,
                },
                warranty_expiry_sent: false,
            },
        });

        const results=[]

        for(const customer of warrentyExpire){
            const formate = formatDate(customer.warranty_expiry_date!)

            const result = await sendWarrentySendMessage({
                CustomerName: customer.name,
                CustomerPhoneNumber: customer.phone_number,
                ExpiredDate:formate
            });

            await prisma.customer.update({
                where:{
                    id:customer.id,
                },
                data:{
                    warranty_expiry_sent:true
                }
            })

            results.push({
                customerId:customer.id,
                name:customer.name,
                sent:true,
                whatsappResult:result
            })
        }

        return NextResponse.json(
            {
                success:true,
                processed:results.length,
                details:results
            }
        )




        
    } catch (error) {
        console.error("Cron error warrenty:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Internal Server Error" },
      { status: 500 }
    );
    }
}