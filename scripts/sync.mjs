// Node 22+, no packages or credentials. Only the documented public TiboSay endpoint.
import {mkdir,writeFile,readFile,copyFile} from 'node:fs/promises';
export const endpoint='https://tibosay.com/api/codex/v1/status';
const website='https://likesunsmile.github.io/codex-reset-taiwan/status.json';
const iso=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?Z$/.test(v)&&Number.isFinite(Date.parse(v));
function record(v){
  if(v===null||v===undefined)return null;
  const id=typeof v.id==='string'?v.id.replace(/^scheduled-/,''):'';
  if(!/^\d{10,25}$/.test(id)||(v.id!==id&&v.status!=='scheduled')||v.source?.author!=='thsottiaux'||v.source?.type!=='x_post'||v.source.url!==`https://x.com/thsottiaux/status/${id}`||!iso(v.announced_at)||typeof v.text!=='string'||v.text.length>8000||!['regular','banked'].includes(v.reset_type)||!['scheduled','executed'].includes(v.status))throw Error('Invalid upstream event');
  if(v.scheduled_for!==null&&!iso(v.scheduled_for))throw Error('Invalid scheduled time');
  return{id,type:v.reset_type,status:v.status,publishedAt:new Date(v.announced_at).toISOString(),targetAt:v.scheduled_for?new Date(v.scheduled_for).toISOString():null,text:v.text.slice(0,700),url:v.source.url,precision:/\bEOD\b|end of (?:the )?day/i.test(v.text)?'day-end':'approximate'};
}
export function normalize(payload,now=Date.now()){
  if(payload?.meta?.api_version!=='v1'||!iso(payload.meta.generated_at)||!payload.data||!('scheduled_reset' in payload.data))throw Error('Unsupported upstream schema');
  const generated=Date.parse(payload.meta.generated_at);
  if(generated>now+300000||now-generated>6*3600000)throw Error('Upstream timestamp stale or future');
  const scheduled=record(payload.data.scheduled_reset),latest=record(payload.data.latest_reset);
  let issue='',candidate=null;
  if(scheduled){
    if(scheduled.type!=='regular'||scheduled.status!=='scheduled')issue='來源不是待發生的全球重置，未套用倒數。';
    else if(!scheduled.targetAt)issue='來源未提供有時區的預計時間，未套用倒數。';
    else if(Date.parse(scheduled.targetAt)<=now)issue='來源的預計時間已過，未套用倒數；請核對原文。';
    else if(Date.parse(scheduled.targetAt)-now>30*86400000||Date.parse(scheduled.targetAt)<Date.parse(scheduled.publishedAt))issue='來源時間不合理，未套用倒數。';
    else if(scheduled.precision==='day-end')issue='原文只承諾當天結束前（EOD），沒有指定重置時刻；不顯示精確倒數。';
    else{
      // Explicit PST/PDT clock statements must agree with the supplied instant.
      const m=/\b(\d{1,2})(?::(\d\d))?\s*(am|pm)\s*(PST|PDT)\b/i.exec(scheduled.text);
      if(m){const hour=(+m[1]%12)+(m[3].toLowerCase()==='pm'?12:0),offset=m[4].toUpperCase()==='PST'?-8:-7,d=new Date(Date.parse(scheduled.targetAt)+offset*3600000);if(+m[1]<1||+m[1]>12||d.getUTCHours()!==hour||d.getUTCMinutes()!==+(m[2]||0))issue='來源原文時刻與結構化時間衝突，未套用倒數。';
        if(/\btomorrow\b/i.test(scheduled.text)){const next=new Date(Date.parse(scheduled.publishedAt)+offset*3600000+86400000);if(d.toISOString().slice(0,10)!==next.toISOString().slice(0,10))issue='來源的明天與發布日期不一致，未套用倒數。';}}
      if(!issue)candidate=scheduled;
    }
  }else issue='來源目前沒有下一次全球重置時間，保留原倒數。';
  return{version:1,attemptedAt:new Date(now).toISOString(),retrievedAt:new Date(now).toISOString(),upstreamGeneratedAt:new Date(generated).toISOString(),health:'ok',issue,candidate,scheduled,latest};
}
async function json(url){const r=await fetch(url,{signal:AbortSignal.timeout(20000),headers:{Accept:'application/json','User-Agent':'Codex-Reset-Taiwan/1.2 (+https://github.com/likesunsmile/codex-reset-taiwan)'}});if(!r.ok)throw Error('HTTP '+r.status);const s=await r.text();if(s.length>300000)throw Error('Response too large');return JSON.parse(s);}
export async function build(){
  await mkdir('dist',{recursive:true});await copyFile('index.html','dist/index.html');await writeFile('dist/.nojekyll','');
  let result;try{result=normalize(await json(endpoint));}
  catch(err){let previous=null;try{const p=await json(website);if(p.version===1&&iso(p.retrievedAt))previous=p;}catch{}
    result={...(previous||{version:1,retrievedAt:null,upstreamGeneratedAt:null,candidate:null,scheduled:null,latest:null}),attemptedAt:new Date().toISOString(),health:'error',issue:'本次來源查詢失敗；顯示最後成功資料或初始手動預估。'};console.warn('Sync unavailable:',String(err.message).slice(0,120));}
  await writeFile('dist/status.json',JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify({health:result.health,retrievedAt:result.retrievedAt,candidate:result.candidate?.id||null,issue:result.issue}));
}
