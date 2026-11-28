import http from 'node:http';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.dirname(fileURLToPath(import.meta.url));
const files={'/':['index.html','text/html; charset=utf-8'],'/index.html':['index.html','text/html; charset=utf-8'],'/refinement.css':['refinement.css','text/css; charset=utf-8'],'/deep-sea.css':['deep-sea.css','text/css; charset=utf-8'],'/styles.css':['styles.css','text/css; charset=utf-8'],'/app.js':['app.js','text/javascript; charset=utf-8'],'/assistant.js':['assistant.js','text/javascript; charset=utf-8'],'/experience.js':['experience.js','text/javascript; charset=utf-8'],'/assets/PublicSans.ttf':['assets/PublicSans.ttf','font/ttf'],'/assets/Gloock-Regular.ttf':['assets/Gloock-Regular.ttf','font/ttf']};
const server=http.createServer(async(req,res)=>{const file=files[new URL(req.url,'http://localhost').pathname];if(!file){res.writeHead(404);res.end('Não encontrado');return}try{res.writeHead(200,{'Content-Type':file[1],'Cache-Control':'no-store'});res.end(await readFile(path.join(root,file[0])))}catch{res.writeHead(500);res.end('Não foi possível abrir o arquivo local.')}});
server.listen(4173,'127.0.0.1',()=>console.log('Nexo disponível em http://127.0.0.1:4173'));
server.on('error',err=>{console.error(err.code==='EADDRINUSE'?'A porta 4173 já está em uso. Feche a outra instância do Nexo.':err.message);process.exit(1)});
