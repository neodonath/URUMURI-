// Payment adapter boundary. No real money is collected until a supported provider is configured.
async function createCheckout({userId,amountRwf,description,reference}){if(!process.env.PAYMENT_PROVIDER||process.env.PAYMENT_PROVIDER==='disabled')throw new Error('Online payments are not configured yet. An administrator must connect a payment provider before charging users.');
// Implement the selected provider's authenticated checkout API here. Never trust a browser success response.
throw new Error('The configured payment provider adapter is not implemented. Provider credentials and webhook verification are required.');}
module.exports={createCheckout};
