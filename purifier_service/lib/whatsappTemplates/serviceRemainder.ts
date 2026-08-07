const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
const ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN_PERMENENT;
const remainder_days = 3
const REMAINDER_DAYS = `${remainder_days}`

export async function sendServiceRemainderMessage(data:ServiceRemainder){
    if (!PHONE_NUMBER_ID || !ACCESS_TOKEN) {
        return;
    }
    try {
        const response = await fetch(`https://graph.facebook.com/v17.0/${PHONE_NUMBER_ID}/messages`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
                "Authorization":`Bearer ${ACCESS_TOKEN}`
            },
            body:JSON.stringify({
                messaging_product:"whatsapp",
                to:`91${data.CustomerPhoneNumber}`,
                type:"template",
                template:{
                    name:"serviceremainder",
                    language:{
                        code:"en"
                    },
                    components:[{
                        type:"body",
                        parameters:[
                            {
                                type:"text",
                                text: `${data.CustomerName}`
                            },
                            {
                                type:"text",
                                text: REMAINDER_DAYS
                            },
                            {
                                type:"text",
                                text:`${data.ServiceDate}`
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
        console.log(`Whatsapp Service Remainder Message sent`, result)
        return result;
    } catch (error) {
        console.log(`Error in Whatsapp Service Remainder Message ${error}`)
        return { error: 'Failed to send message' };
    }
}


type ServiceRemainder={
    CustomerPhoneNumber: String,
    CustomerName: String,
    ServiceDate: String

}