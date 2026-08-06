

const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
const ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN_PERMENENT;

export async function sendPurchaseMessage(data:Purchase){
    try {
        if (!PHONE_NUMBER_ID || !ACCESS_TOKEN) {
            return;
        }

        const response = await fetch(`https://graph.facebook.com/v17.0/${PHONE_NUMBER_ID}/messages`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json",
                "Authorization":`Bearer ${ACCESS_TOKEN}` 
            },
            body: JSON.stringify({
                messaging_product: "whatsapp",
                to:`91${data.CustomerPhoneNumber}`,
                type:"template",
                template:{
                    name:"purchase",
                    language:{
                        code:"en"
                    },
                    components:[{
                    type:"body",
                    parameters: [
                        {
                            type:"text",
                            text:`${data.CustomerName}`
                        }
                    ]
                }]
                },
                
            })
        })
        const result = await response.json();
        if(!response.ok){
            console.error(result);
        }
        console.log(`Purchase Message sent`, result);
    } catch (error) {
        console.error(error);
        console.log(`Error in Send whatsapp purchase Message ${error}`)

    }
}

type Purchase = {
    CustomerName: string;
    CustomerPhoneNumber: string
}