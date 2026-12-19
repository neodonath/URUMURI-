const OpenAI=require('openai');
function client(){if(process.env.AI_ENABLED!=='true'||!process.env.AI_API_KEY)throw new Error('AI is not configured. Add an API key to .env and set AI_ENABLED=true.');return new OpenAI({apiKey:process.env.AI_API_KEY,baseURL:process.env.AI_BASE_URL||undefined});}
async function complete(messages,opts={}){const c=client();const r=await c.chat.completions.create({model:process.env.AI_MODEL||'gpt-4o-mini',messages,temperature:opts.temperature??0.4});return r.choices?.[0]?.message?.content||'I could not generate an answer.';}
async function embed(text){const c=client();const r=await c.embeddings.create({model:process.env.AI_EMBEDDING_MODEL||'text-embedding-3-small',input:text.slice(0,8000)});return r.data[0].embedding;}
module.exports={complete,embed};
