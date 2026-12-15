importScripts('model.js')
const db=chrome.storage.session
function lesson(t){
 if(!t?.url)return
 const u=new URL(t.url)
 if(!u.hostname.endsWith('.chaoxing.com')||!u.pathname.includes('/mycourse/studentstudy'))return
 const p=Object.fromEntries([...u.searchParams].map(([k,v])=>[k.toLowerCase(),v]))
 if(p.courseid&&p.chapterid)return {id:t.id,key:[p.courseid,p.clazzid||''].join('/'),chapter:p.chapterid}
}
async function note(id,msg){
 await chrome.tabs.sendMessage(id,{msg},{frameId:0}).catch(()=>{})
}
async function stop(q,msg){
 await db.remove('q')
 if(q){
 const id=q.items[0].id
 await chrome.action.setBadgeText({tabId:id,text:''}).catch(()=>{})
 await chrome.tabs.sendMessage(id,{cancel:true,msg}).catch(()=>{})
 }
}
async function start(q){
 const id=q.items[0].id
 q.run=crypto.randomUUID(); await db.set({q})
 await chrome.action.setBadgeText({tabId:id,text:'ON'})
 await note(id,'连播中 · 播完将查找下一节｜点击扩展停止')
 await chrome.tabs.sendMessage(id,{play:true}).catch(()=>note(id,'请刷新学习页后重试'))
}
async function toggle(t){
 const {q}=await db.get('q')
 if(q)return stop(q,'已停止连播，当前播放由你控制')
 const first=lesson(t)
 if(!first){
 await chrome.action.setBadgeText({tabId:t.id,text:'学习页'})
 return
 }
 const seen=new Set()
 const items=(await chrome.tabs.query({windowId:t.windowId})).filter(x=>x.index>=t.index).sort((a,b)=>a.index-b.index).map(lesson).filter(x=>x&&x.key===first.key&&!seen.has(x.chapter)&&seen.add(x.chapter))
 if(items[0]?.id===t.id)await start({items,windowId:t.windowId})
}
function same(t,x){
 const l=lesson(t)
 return l&&l.id===x.id&&l.key===x.key&&l.chapter===x.chapter
}
async function receive(m,s){
 const {q}=await db.get('q')
 if(!q||q.moving||!same(s.tab,q.items[0]))return
 const id=s.tab.id
 if(m.quiz||m.result||m.check)return handleQuiz(m,q)
 if(m.notice)return note(id,m.notice)
 if(m.ready)return {play:true}
 if(!m.end||ending.has(q.run))return
 ending.add(q.run)
 try{
 await note(id,'本讲已播完，等待页面保存进度…')
 await new Promise(r=>setTimeout(r,4500))
 const live=(await db.get('q')).q
 if(!live||live.run!==q.run)return
 const tabs=await chrome.tabs.query({windowId:q.windowId})
 if(!same(tabs.find(t=>t.active),q.items[0]))return stop(q,'已切换页面，连播停止')
 if(q.items.length===1){
 q.moving=true
 await db.set({q})
 await note(id,'正在打开下一节…')
 const clicked=await chrome.tabs.sendMessage(id,{advance:true},{frameId:0}).catch(()=>null)
 if(clicked===false)return stop(q,'未找到可用的「下一节」，请查看课程目录')
 for(let i=0;i<40;i++){
 await new Promise(r=>setTimeout(r,500))
 const current=await chrome.tabs.get(id).catch(()=>null)
 if((await db.get('q')).q?.run!==q.run)return
 const dest=lesson(current)
 if(!current?.active||!dest||dest.key!==q.items[0].key)return stop(q,'已离开当前课程，连播停止')
 if(current.status==='loading')continue
 if(dest.chapter!==q.items[0].chapter||await chrome.tabs.sendMessage(id,{probe:true},{frameId:0}).catch(()=>false)){
 if((await db.get('q')).q?.run!==q.run)return
 return start({items:[dest],windowId:current.windowId})
 }
 }
 return stop(q,'未确认下一节已打开，请检查页面后重新启动')
 }
 const next=q.items[1]

 if(!tabs.some(t=>same(t,next)))return stop(q,'下一讲已关闭或改变，请重新开始')
 await stop(q,'本讲播放结束')
 q.items.shift()
 await chrome.tabs.update(next.id,{active:true})
 await start(q)
 }finally{ending.delete(q.run)}
}
const ending=new Set()
chrome.action.onClicked.addListener(toggle)
chrome.runtime.onMessage.addListener((m,s,reply)=>{
 receive(m,s).then(reply,()=>reply(null))
 return true
})
chrome.tabs.onRemoved.addListener(async id=>{
 const {q}=await db.get('q')
 if(q?.items[0].id===id)await stop(q,'')
})


