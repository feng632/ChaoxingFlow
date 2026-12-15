(()=>{
const send=m=>chrome.runtime.sendMessage(m).catch(()=>null)
let box,watch,attempted
function show(msg){
 if(self!==top)return
 if(!box){
 box=document.createElement('div')
 box.style.cssText='position:fixed;bottom:18px;left:24px;z-index:2147483647;background:#173657;color:white;padding:10px 16px;border-radius:12px;font:14px/1.6 sans-serif;pointer-events:none'
 document.body.append(box)
 }
 box.textContent=msg
}
function videos(){
 return [...document.querySelectorAll('video')].filter(v=>v.clientWidth>100&&v.clientHeight>60)
}
function quizOpen(){
 return [...document.querySelectorAll('.ans-videoquiz')].some(e=>e.getClientRects().length&&getComputedStyle(e).visibility==='visible')
}
document.addEventListener('playing',e=>{
 if(e.target===attempted&&!quizOpen())send({notice:'视频播放中 · 连播已开启'})
},true)
function scan(){
 const v=videos()[0]
 if(!v||document.hidden||attempted===v)return
 if(v.ended&&attempted!==v){attempted=v;return send({notice:'本讲已在结尾，请打开下一节再启动'})}
 attempted=v

 if(v.paused&&!quizOpen())v.play().catch(()=>{if(v===attempted&&v.paused&&!quizOpen())send({notice:'请点击视频播放，播完后将继续连播'})})
}
function begin(){
 clearInterval(watch)
 attempted=null
 scan()
 watch=setInterval(scan,800)
 const timer=watch; setTimeout(()=>clearInterval(timer),20000)
}
document.addEventListener('ended',e=>{
 if(e.target===attempted&&attempted.ended){
 clearInterval(watch)
 if(videos().length>1)return send({notice:'检测到多个视频，请手动选择下一段'})
 send({end:true})
 }
},true)
let previous
function snapshot(){
 const list=[]
 function walk(doc){
 for(const v of doc.querySelectorAll('video'))list.push({v,src:v.currentSrc||v.src})
 for(const f of doc.querySelectorAll('iframe')){
 try{if(f.contentDocument)walk(f.contentDocument)}catch{}
 }
 }
 walk(document)
 return list
}
function advance(){
 if(document.hidden)return false
 const candidates=[...document.querySelectorAll('a,button,span,div,input[type=button],li,[role=button]')].filter(e=>{
 const label=(e.value||e.textContent||'').replace(/\s/g,'')
 return label==='下一节'&&e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden'
 })
 const buttons=candidates.filter(e=>!candidates.some(c=>c!==e&&e.contains(c)))
 if(buttons.length!==1)return false
 const b=buttons[0]
 if(b.closest('[disabled],[aria-disabled=true],.disabled,.disable,[inert]')||getComputedStyle(b).pointerEvents==='none')return false
 const link=b.closest('a')
 if(link&&link.target==='_blank')return false
 previous=snapshot()
 b.click()
 return true
}
chrome.runtime.onMessage.addListener((m,s,reply)=>{
 if(m.advance&&self===top){reply(advance());return}
 if(m.probe&&self===top){
 reply(!!previous&&snapshot().some(({v,src})=>src&&!v.ended&&v.clientWidth>100&&!previous.some(p=>p.v===v&&p.src===src)))
 return
 }
 if(m.cancel){clearInterval(watch);attempted=null} if(m.msg)show(m.msg)
 if(m.play)begin()
})

 send({ready:true}).then(r=>{if(r?.play)begin()})
})()


