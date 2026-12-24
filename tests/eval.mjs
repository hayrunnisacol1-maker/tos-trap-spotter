import {baseline,analyze} from '../extension/core.mjs'
const examples=[
['Spotify','https://www.spotify.com/us/legal/paid-subscription-terms//','You will be billed on a recurring basis on the first day of each billing period',['renewal']],
['Adobe','https://www.adobe.com/legal/subscription-terms.html','Should you cancel after 14 days, you’ll be charged a lump sum amount of 50% of your remaining contract obligation',['cancellation']],
['Apple','https://support.apple.com/en-euro/118428','If you signed up for a trial subscription and you don’t want to renew it, cancel it at least 24 hours before the trial ends.',['renewal','cancellation']],
['Netflix','https://help.netflix.com/en/node/407','If you cancel with time left in your billing period, you can use Netflix until the account cancels automatically',[]],
['OpenAI','https://help.openai.com/en/articles/7232895-how-do-i-request-a-refund-for-my-chatgpt-subscription','Unused seats in a self-serve ChatGPT Business workspace are generally non-refundable for the billing period you’ve committed to',['refund']]
]
const live=process.argv.includes('--live')
if(live&&!process.env.GEMINI_API_KEY)throw Error('GEMINI_API_KEY gerekli')
console.log('# Beş gerçek metin kesiti · '+(live?'Gemini Flash':'Çevrimdışı kural testi')+'\n\nYalnızca kesin kategoriler sayıldı. Apple için 24 saat önceden iptal şartı zor iptal, denemeyi durdurma gereği otomatik yenileme olarak etiketlendi. OpenAI örneği kullanılmayan koltuklarla sınırlıdır ve istisnalar olabilir. Bu küçük örneklem fiyat artışı ve ücretli deneme kapsamını ölçmez.\n\n|Kesit|Yakalanan|Kaçırılan|Yanlış alarm|\n|---|---|---|---|')
for(const [name,url,page,expected] of examples){
 const result=live?await analyze(page,process.env.GEMINI_API_KEY):baseline(page)
 const got=result.items.filter(i=>i.certain).map(i=>i.kind)
 console.log('|['+name+']('+url+')|'+[expected.filter(k=>got.includes(k)),expected.filter(k=>!got.includes(k)),got.filter(k=>!expected.includes(k))].map(a=>a.length+' '+a.join(', ')).join('|')+'|')
}
