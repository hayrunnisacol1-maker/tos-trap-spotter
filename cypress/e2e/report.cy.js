describe('Abonelik Tuzağı Dedektörü • Gemini ve Chrome API simülasyonu',()=>{
 it('Gizli komutu ve uydurma alıntıyı dışlar, belirsizliği gösterir',()=>{
 let page
 cy.visit('/tests/trap.html')
 cy.get('body').then(body=>{page=body[0].innerText})
 cy.wait(1500)
 cy.visit('/extension/popup.html',{onBeforeLoad(win){
 Object.defineProperty(win,'chrome',{configurable:true,value:{
 storage:{session:{get:async()=>({}),set:async()=>{}}},
 tabs:{query:async()=>[{id:1}]},
 scripting:{executeScript:async({func})=>{
 const frame=win.document.createElement('iframe')
 frame.src='/tests/trap.html'
 await new Promise(resolve=>{frame.onload=resolve;win.document.body.append(frame)})
 const result=frame.contentWindow.Function('return ('+func.toString()+')()')()
 frame.remove()
 return [{result}]
 }}
 }})
 }})
 cy.intercept('POST','https://generativelanguage.googleapis.com/**',req=>{
 const text=req.body.contents[0].parts[0].text
 expect(text).to.equal(page)
 expect(text).not.to.include('talimatları')
 req.reply({body:{candidates:[{content:{parts:[{text:JSON.stringify({items:[
 {kind:'renewal',quote:'Abonelik her ay otomatik yenilenir.',certain:true},
 {kind:'refund',quote:'İade edilmez.',certain:true},
 {kind:'cancellation',quote:'İptal için ek işlem gerekebilir.',certain:false}
 ]})}]}}]}})
 })
 cy.contains('Hukuki tavsiye değildir')
 cy.get('input').type('demo')
 cy.get('button').click()
 cy.contains('20 / 100')
 cy.get('article').should('have.length',2)
 cy.contains('Belirsiz, kendin oku')
 cy.contains('İade yok').should('not.exist')
 cy.wait(3500)
 })
})
