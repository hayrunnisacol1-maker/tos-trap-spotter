import {analyze,labels} from './core.mjs'
export function readPage(){
 return window.getSelection().toString().trim() || document.body.innerText
}
const $=s=>document.querySelector(s)
const input=$('input'),btn=$('button'),status=$('output'),list=$('section')
input.value=(await chrome.storage.session.get('key')).key||''
input.onchange=()=>chrome.storage.session.set({key:input.value.trim()})
btn.onclick=async()=>{
 btn.disabled=true
 list.replaceChildren()
 status.textContent='Koşullar inceleniyor…'
 try{
 const [tab]=await chrome.tabs.query({active:true,currentWindow:true})
 const [{result}]=await chrome.scripting.executeScript({target:{tabId:tab.id},func:readPage})
 const {items,score}=await analyze(result,input.value.trim())
 status.textContent='Risk puanı · '+score+' / 100'
 const add=(parent,tag,text)=>{
 const el=document.createElement(tag)
 el.textContent=text
 parent.append(el)
 return el
 }
 add(list,'p',items.length?'Her kesin kategori 20 puan.':'Doğrulanmış bulgu yok. Riskler gözden kaçabilir.')
 for(const item of items){
 const card=add(list,'article','')
 add(card,'b',labels[item.kind])
 if(!item.certain)add(card,'strong','Belirsiz, kendin oku')
 add(card,'blockquote',item.quote)
 }
 }catch(e){status.textContent=e.message.includes('access')?'Bu sayfa okunamadı. Normal bir web sayfası aç.':e.message}
 finally{btn.disabled=false}
}
