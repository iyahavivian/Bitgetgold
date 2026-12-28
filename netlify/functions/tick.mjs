import engine from "../../engine.js";
import {candles,read,update,step,manual,live,ema200} from "./api.mjs";
const dirsOf=c=>[engine.crt(c),engine.reversal(c).set,engine.trend(c).set].filter(Boolean).map(s=>s.dir);
export default async()=>{await live(1,dirsOf).catch(e=>console.error(e));
 const mins=await candles(60,240),m15=(await candles(900,1000)).slice(0,-1);
 const side=m15[m15.length-1].c>ema200(m15)?"BUY":"SELL";
 for(const n of [1,2]){const u=await read(n);if(u.man?.length){const data={};for(const s of new Set(u.man.map(t=>t.s)))data[s]=await candles(60,240,s);await update(n,u=>manual(u,data))}
  const ex=u.api&&u.api!="off";if((!u.on||ex)&&!u.open.length)continue;
  const c=(await candles(u.tf=="5m"?300:60,400)).slice(0,-1);
  const dirs=dirsOf(c);
  await update(n,u=>{if(!u.api||u.api=="off")return step(u,mins,dirs,c[c.length-1].t,side);
   return{...step({...u,on:false},mins,dirs,0,side),on:u.on,note:u.note}})}};
export const config={schedule:"* * * * *"};
