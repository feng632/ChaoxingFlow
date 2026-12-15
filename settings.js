const el=id=>document.getElementById(id)
const {local}=chrome.storage
async function refresh(){
 const {bank={},log=[]}=await local.get(['bank','log'])
 const scored=log.filter(x=>x.result!=='待确认')
 el('stats').textContent='题库 '+Object.keys(bank).length+' 题 · 最近已判定 '+scored.length+' 题 · 正确率 '+(scored.length?Math.round(100*scored.filter(x=>x.result==='正确').length/scored.length)+'%':'—')
 el('history').replaceChildren(...log.map(x=>{
 const p=document.createElement('p')
 p.textContent=x.result+' · '+x.source+' · '+x.title+' → '+x.answer
 return p
 }))
}
;(async()=>{
 const cfg=await local.get(['enabled','submit','model'])
 for(const id of ['enabled','submit'])el(id).checked=!!cfg[id]
 if(cfg.model)el('model').value=cfg.model
 await keyStatus()
 await refresh()
})()
el('save').onclick=async()=>{
 const key=el('key').value.trim()
 if(key){
 await local.setAccessLevel({accessLevel:'TRUSTED_CONTEXTS'})
 await local.set({key})
 el('key').value=''
 await keyStatus()
 }
 await local.set({enabled:el('enabled').checked,submit:el('submit').checked,model:el('model').value})
 el('state').textContent='已保存'
}
el('clear').onclick=async()=>{
 if(confirm('删除本地题库和答题记录？'))await local.remove(['bank','log'])
}
chrome.storage.onChanged.addListener(refresh)

async function keyStatus(){
 const saved=!!(await local.get('key')).key
 el('key').placeholder=saved?'已保存 · 留空保留原密钥，输入新密钥可替换':'输入 API Key'
 el('forget').disabled=!saved
}
el('forget').onclick=async()=>{
 if(!confirm('删除本机保存的 DeepSeek API Key？'))return
 await local.remove('key')
 el('key').value=''
 await keyStatus()
 el('state').textContent='密钥已删除'
}
