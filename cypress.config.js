const {defineConfig}=require('cypress')
const http=require('node:http')
const fs=require('node:fs')
module.exports=defineConfig({video:true,e2e:{
 baseUrl:'http://127.0.0.1:4189',supportFile:false,
 setupNodeEvents(on){
 const server=http.createServer((req,res)=>{
 const path=req.url.slice(1)
 if(!['tests/trap.html','extension/popup.html','extension/core.mjs','extension/popup.mjs'].includes(path)){
 res.writeHead(404);return res.end()
 }
 res.setHeader('Content-Type',path.endsWith('.mjs')?'text/javascript':'text/html')
 fs.createReadStream(path).pipe(res)
 }).listen(4189,'127.0.0.1')
 on('after:run',()=>server.close())
 }
}})
