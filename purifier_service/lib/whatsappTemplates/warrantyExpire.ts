const PHONE_NUMBER_ID = process.env.WHATSAPP_PHONE_NUMBER_ID;
const ACCESS_TOKEN = process.env.WHATSAPP_ACCESS_TOKEN_PERMENENT;

export async function sendWarrentySendMessage(data:WarrantyData){
    try {
        const responce = await fetch(`https://graph.facebook.com/v17.0/${PHONE_NUMBER_ID}/messages`,{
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
                    name:"warantyexpired",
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
                                text:`${data.ExpiredDate}`
                            }
                        ]
                    }]
                }
            })
        })

        const result = await responce.json()
        if(!responce.ok){
            console.error(result)
        }
        console.log(`Whatsapp Warrenty Message sent`,result)
        return result;
    } catch (error) {
        console.log(`Error in Whatsapp Warrenty Message ${error}`)
        return { error: 'Failed to send message' };
    }
}

type WarrantyData = {
    CustomerName: string;
    CustomerPhoneNumber: string;
    ExpiredDate:string
}