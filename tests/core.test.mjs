import test from 'node:test'
import assert from 'node:assert/strict'
import {report,labels,analyze} from '../extension/core.mjs'
const quote='Abonelik yenilenir.'
const item={quote,kind:'renewal',certain:true}
const check=(...items)=>report(JSON.stringify({items}),quote)
test('Birebir alıntı şartı',()=>assert.equal(check({...item,quote:quote.toUpperCase()}).items.length,0))
test('Tekrar ve belirsizlik',()=>{
 assert.equal(check(item,item).score,20)
 assert.equal(check({...item,certain:false}).score,0)
})
test('Üst sınır',()=>assert.equal(check(...Object.keys(labels).map(kind=>({...item,kind}))).score,100))
test('Şema ve bozuk JSON',()=>{
 for(const raw of ['{','null','{"items":[],"score":10}'])assert.throws(()=>report(raw,quote))
 for(const change of [{kind:'spam'},{certain:'true'},{quote:''},{score:100}])assert.throws(()=>check({...item,...change}))
})
test('Boş veri, uzun girdi ve anahtar',async()=>{
 for(const args of [[' ','abc'],['x'.repeat(120001),'abc'],[quote,'']])await assert.rejects(analyze(...args))
})
test('Gemini isteği ve model yanıtı',async t=>{
 t.mock.method(globalThis,'fetch',async(url,options)=>{
 assert.ok(!url.includes('secret'))
 assert.equal(options.headers['x-goog-api-key'],'secret')
 const body=JSON.parse(options.body)
 assert.equal(body.contents[0].parts[0].text,quote)
 assert.equal(body.generationConfig.responseMimeType,'application/json')
 return Response.json({candidates:[{content:{parts:[{text:JSON.stringify({items:[item]})}]}}]})
 })
 assert.deepEqual(await analyze(quote,'secret'),{score:20,items:[item]})
})
test('Kota hatası',async t=>{
 t.mock.method(globalThis,'fetch',async()=>new Response(null,{status:429}))
 await assert.rejects(analyze(quote,'secret'),/429/)
})
test('Beş kategorinin Türkçe örnekleri',async()=>{
 const {baseline}=await import('../extension/core.mjs')
 const text=['Paket otomatik yenilenir.','İptal yalnızca telefon ile yapılır.','Ücret iade edilmez.','Şirket fiyatı artırabilir.','Deneme sonrası ücretli olur.']
 assert.equal(baseline(text.join('\n')).score,100)
})
