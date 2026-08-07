const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
const ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN_PERMENENT;

export async function sendAfterServiceMessage(data:AfterService){
    if (!PHONE_NUMBER_ID || !ACCESS_TOKEN) {
        return;
    }
    try {
        const response = await fetch(`https://graph.facebook.com/v17.0/${PHONE_NUMBER_ID}/messages`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
                "Authorization": `Bearer ${ACCESS_TOKEN}`
            },
            body:JSON.stringify({
                messaging_product:"whatsapp",
                to:`91${data.CustomerPhoneNumber}`,
                type:"template",
                template:{
                    name:"afterservice",
                    language:{
                        code:"en"
                    },
                    components:[{
                        type:"body",
                        parameters:[
                            {
                                type:"text",
                                text:`${data.CustomerName}`
                            },
                            {
                                type:"text",
                                text:`${data.ServiceCharge}`
                            }
                        ]
                    }]
                }
            })
        })

        const result = await response.json()
        if(!response.ok){
            console.error(result)
        }
        console.log(`Whatsapp After Service Message sent`,result)
        return result;
    } catch (error) {
        console.log(`err in after service message "/lib/whatsappTemplates" : ${error}`)
        return { error: 'Failed to send message' };
    }
}

type AfterService={
    CustomerName:string,
    CustomerPhoneNumber:string,
    ServiceCharge:number
}