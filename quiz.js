(()=>{
const send=m=>chrome.runtime.sendMessage(m).catch(()=>null)
const note=notice=>send({notice})
const visible=e=>e&&e.getClientRects().length&&getComputedStyle(e).visibility==='visible'
const text=e=>e?.textContent.trim()
let timer,epoch=0,last='',pending,busy=false
function reset(){
 clearInterval(timer)
 epoch++
 last=''
 pending=null
 busy=false
}
function read(root){
 const titles=root.querySelectorAll('.tkItem_title')
 const title=text(titles[0]),kind=text(root.querySelector('.tkTopic_title')||root.closest('.ans-videoquiz')?.querySelector('.tkTopic_title'))||''
 if(titles.length!==1||!title||root.querySelector('.tkItem_title img,.ans-videoquiz-opt img'))return
 const rows=[...root.querySelectorAll('.ans-videoquiz-opt')]
 const fields=[...root.querySelectorAll('input[type=text],input:not([type]),textarea')].filter(visible)
 const type=fields.length&&!rows.length?'填空':root.querySelector('input[type=checkbox]')?'多选':/填空/.test(kind)?'填空':/判断/.test(kind)?'判断':/多选/.test(kind)||(!/单选/.test(kind)&&root.querySelector('input[type=checkbox]'))?'多选':'单选'
 const fill=type==='填空',multi=type==='多选'
 const controls=fill?fields:rows.map(row=>row.querySelector(multi?'input[type=checkbox]':'input[type=radio]'))
 const options=fill?[]:rows.map(text)
 const count=controls.length
 if(count<(fill?1:2)||count>10||!options.every(Boolean)||controls.some(c=>!c||c.disabled||c.readOnly)||type==='判断'&&count!==2||fill&&root.querySelector('input[type=radio],input[type=checkbox]')||!fill&&fields.length)return
 const key=JSON.stringify([type,title,options,count])
 const dirty=()=>controls.some(c=>fill?c.value!=='':c.checked)
 function apply(index){
 const choices=multi?index:[index]
 if(fill)controls.forEach((c,i)=>{
 c.value=index[i]
 for(const name of ['input','change'])c.dispatchEvent(new Event(name,{bubbles:true}))
 })
 else choices.forEach(i=>controls[i].click())
 return ()=>controls.every((c,i)=>c.isConnected&&(fill?c.value===index[i]:c.checked===choices.includes(i)))
 }
 return {title,type,options,count,key,dirty,apply}
}

function batch(root){
 const titles=[...root.querySelectorAll('.tkItem_title')].filter(visible)
 if(!titles.length)return
 const list=titles.map(t=>read(t.closest('.tkItem')||root))
 if(list.some(x=>!x))return
 return {list,key:JSON.stringify(list.map(x=>x.key))}
}
async function tick(version){
 if(document.hidden||busy||version!==epoch)return
 const roots=[...document.querySelectorAll('.ans-videoquiz')].filter(visible)
 if(!roots.length){last='';pending=null;return}
 if(roots.length!==1)return
 const root=roots[0],find=s=>root.querySelector(s)
 const total=Number(text(find('.tkTopic_numbar'))?.match(/共\s*(\d+)\s*题/)?.[1]||0)
 const score=()=>Number(text(find('#rightNum'))||0)
 const n=score()
 const failed=()=>['#spanNotBackPoint','#spanNot','#spanNotBack'].some(s=>visible(find(s)))
 const data=batch(root)
 busy=true
 try{
 if(pending&&pending.root!==root){pending=null;last=''}
 if(pending){
 const p=pending
 if(failed()){
 pending=null
 if(p.entries.length===1&&p.matches())await send({result:p.entries[0].id,ok:false})
 return note('未全部答对，请手动核对')
 }
 if(n>=p.base+p.entries.length&&!p.confirmed){
 p.confirmed=true
 if(p.matches())for(const a of p.entries)await send({result:a.id,ok:true})
 if(version!==epoch)return
 }
 if(p.confirmed&&n>=p.total){
 const btn=find('#videoquiz-continue')
 if(!p.auto){pending=null;return note('已全部答对，请点击继续学习')}
 if(visible(btn)&&!btn.disabled&&!document.hidden&&(await send({check:true}))?.submit&&version===epoch){
 pending=null
 btn.click()
 note('已全部答对，继续学习')
 setTimeout(()=>{
 if(version!==epoch||document.hidden||visible(root))return
 const v=document.querySelector('video')
 if(v?.paused&&!v.ended)v.play().catch(()=>note('请点击视频继续'))
 },900)
 }
 return
 }
 if(!data||data.key===p.key){
 const btn=find('#videoquiz-continue')
 if(p.confirmed&&p.auto&&visible(btn)&&!p.next&&!btn.disabled&&/下一题|继续答题|继续学习/.test(text(btn))&&(await send({check:true}))?.submit&&version===epoch){
 p.next=true
 note('已答对 '+n+' / '+p.total+' 题，继续学习')
 btn.click()
 setTimeout(()=>{
 if(version!==epoch||document.hidden||visible(root))return
 const v=document.querySelector('video')
 if(v?.paused&&!v.ended)v.play().catch(()=>note('请点击视频继续'))
 },900)
 }
 return
 }
 if(!p.confirmed&&n===p.base&&total<=1)return
 pending=null
 }
 if(!pending&&visible(find('#videoquiz-continue'))&&/恭喜你，答对了|回答正确/.test(text(root))){
 if(last!=='continued'){
 last='continued'
 note('本题已答对，请点击「继续学习」')
 }
 return
 }
 if(failed()||total&&n>=total)return
 if(!data){
 if(!last){last='?';note('无法分离题目，请手动作答')}
 return
 }
 const {list,key}=data
 if(last===key)return
 if(list.some(x=>x.dirty())){
 last=key
 return note('视频暂停在随堂题 · 已有选项，请核对后手动提交')
 }
 if(total&&n+list.length>total)return
 last=key
 const entries=[],checks=[]
 const matches=()=>checks.every(fn=>fn())
 const valid=()=>version===epoch&&!document.hidden&&visible(root)&&score()===n&&!failed()&&batch(root)?.key===key&&matches()
 for(let i=0;i<list.length;i++){
 if(!(await send({check:true}))?.enabled||!valid())return
 const {title,options,type,count}=list[i]
 note('正在查询第 '+(n+i+1)+' / '+(total||list.length)+' 题 · '+type)
 const a=await send({quiz:{title,options,type,count}})
 if(version!==epoch)return
 if(!a?.id)return note(a?.error||'未获取答案，请手动处理')
 if(!(await send({check:true}))?.enabled||!valid())return
 const now=batch(root).list[i]
 if(now.dirty())return
 checks.push(now.apply(a.index))
 if(!matches())return note('选项冲突，请手动核对')
 entries.push(a)
 }
 pending={entries,key,root,matches,auto:false,base:n,total:total||n+list.length}
 note('已填写 '+list.length+' 题，请核对')
 if(!entries.every(a=>a.submit))return
 await new Promise(r=>setTimeout(r,850))
 const btn=find('#videoquiz-submit')
 const cfg=await send({check:true})
 if(cfg?.enabled&&cfg.submit&&valid()&&visible(btn)&&!btn.disabled&&btn.getAttribute('aria-disabled')!=='true'){
 pending.auto=true
 btn.click()
 note('已提交，等待判定')
 }
 }finally{if(version===epoch)busy=false}
}
function start(){
 reset()
 const v=epoch
 timer=setInterval(()=>tick(v),650)
}
chrome.runtime.onMessage.addListener(m=>{if(m.cancel)reset();if(m.play)start()})
send({ready:true}).then(r=>{if(r?.play&&!epoch)start()})
})()



