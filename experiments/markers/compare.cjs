const fs=require("fs"), {stripTypeScriptTypes}=require('node:module'), assert=require("node:assert/strict")
const {execFileSync}=require('node:child_process')
const methods=["9d1c2fb5098b6f3e21da411954164d2df16d1bd6","1c749a5c089db2f5154777ffc8b5342e2932eb76","HEAD"].map(path=>{
const src=execFileSync('git',['show',path+':packages/framer-motion/src/animation/timeline/index.ts'],{encoding:'utf8'})
return stripTypeScriptTypes('class Runner { '+src.slice(src.indexOf('private cross('),src.indexOf('private pauseAt('))+' }')
})
const fns=methods.map(src=>Function(src+';return Runner.prototype.cross')())
let seed=42;const rand=n=>(seed=(Math.imul(1664525,seed)+1013904223)>>>0)%n
for(let j=0;j<12000;j++){
 const len=[0,1,3,31,32,33,64,128,1024][j%9],from=rand(201)/2,to=rand(201)/2,stop=j%3?undefined:rand(201)/2
 const times=Array.from({length:len},()=>rand(101)).sort((a,b)=>a-b),pause=rand(len+2)
 const out=fns.map(fn=>{
 let hits=[],ctx={stopAt:stop,pauseAt(t){hits.push('pause',t);return true},markers:times.map((time,i)=>({time,pause:i===pause,callback(d){hits.push(i,d);if(j%11===0)ctx.markers=[]}}))}
 return [fn.call(ctx,from,to),ctx.stopAt,hits]})
 assert.deepEqual(out[1],out[0]);assert.deepEqual(out[2],out[0])
}
console.log('12000 comparisons per candidate passed');
(async()=>{const b=await require('playwright').chromium.launch({headless:true});try{console.log(b.version());const p=await b.newPage()
console.log(await p.evaluate(methods=>{
 const fns=methods.map(src=>Function(src+';return Runner.prototype.cross')());let total=0,rows=[]
 for(let n of [8,64,1024])for(let kind of ['reverse','forward','full reverse','full forward']){
 const ctx={markers:Array.from({length:n},(_,time)=>({time,callback(d){total+=d}}))},reps=Math.max(12000,Math.ceil(1600000/n));
 let [from,to]=kind.includes('full')?[-1,n]:[n/2,n/2+1];if(kind.includes('reverse'))[from,to]=[to,from]
 let sets=[[],[],[]];for(let j=0;j<12;j++)for(let k=0;k<3;k++){let i=(j+k)%3,fn=fns[i],start=performance.now();for(let r=0;r<reps;r++)fn.call(ctx,from,to);let t=performance.now()-start;if(t<3){let r2=reps*20;start=performance.now();for(let r=0;r<r2;r++)fn.call(ctx,from,to);t=(performance.now()-start)/20;}if(j>=3)sets[i].push(Math.round(t*1e6/reps))}
 rows.push([n,kind,...sets.map(x=>x.sort((a,b)=>a-b)[4])])}
 return {total,rows}
},methods))}finally{await b.close()}})()
