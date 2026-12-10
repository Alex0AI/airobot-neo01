import path from 'node:path';
import {createBackend} from './app.mjs';
const port=Number(process.env.PORT||4175),host=process.env.HOST||'127.0.0.1';
const backend=createBackend({dbPath:process.env.DATABASE_PATH||path.join(import.meta.dirname,'.data/airobot.sqlite'),allowedOrigins:(process.env.ALLOWED_ORIGINS||'https://alex0ai.github.io,http://127.0.0.1:4174,http://localhost:4174').split(',').map(x=>x.trim()),aiKey:process.env.MODEL_API_KEY||'',aiBase:process.env.MODEL_API_BASE||'https://api.openai.com/v1',aiModel:process.env.MODEL_NAME||''});
backend.server.listen(port,host,()=>console.log(`AIROBOT backend http://${host}:${port} · persistent SQLite`));
for(const signal of ['SIGINT','SIGTERM'])process.on(signal,async()=>{await backend.close();process.exit(0);});
