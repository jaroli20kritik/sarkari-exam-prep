export type R={n:()=>number;i:(a:number,b:number)=>number;p:<T>(x:readonly T[])=>T;s:<T>(x:readonly T[])=>T[]}
export function hash(t:string){let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
export function rng(seed:number):R{
  let a=seed>>>0
  const n=()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296}
  const i=(x:number,y:number)=>x+Math.floor(n()*(y-x+1))
  const s=<T,>(x:readonly T[])=>{const c=[...x];for(let k=c.length-1;k>0;k--){const j=i(0,k);[c[k],c[j]]=[c[j],c[k]]}return c}
  return{n,i,p:x=>x[i(0,x.length-1)],s}
}
