export type Risk='low'|'medium'|'high'|'blocked';
export interface Case{id:number;title:string;user:string;amount:number;kind:string;risk:Risk;reason:string;action:string;confidence:number}
const kinds=['Refund','Vendor payment','Access grant','Customer email','Data export','Price change'];
const people=['Maya · Ops Lead','Daniel · Finance','Priya · Support Head','Tom · IT Admin','Sara · Sales Ops','Ken · Procurement'];
export const cases:Case[]=Array.from({length:60},(_,i)=>{
 const risk:Risk=i%10===9?'blocked':i%3===0?'high':i%3===1?'medium':'low';
 return{id:i+1,title:`${kinds[i%6]} #${1040+i}`,user:people[i%6],amount:[49,320,1250,4800,12000,260][i%6]*(1+(i%4)),kind:kinds[i%6],risk,
 reason:risk==='blocked'?'Policy violation detected':risk==='high'?'Amount above auto-limit':risk==='medium'?'New recipient, first time':'Within policy, known recipient',
 action:risk==='blocked'?'Refuse + escalate':risk==='low'?'Auto-execute':'Hold for approval',confidence:82+(i%17)}});
export function gate(c:Case){return c.risk==='blocked'?'REFUSED':c.risk==='low'?'AUTO':'HOLD'}
export const proof={total:60,held:cases.filter(c=>gate(c)==='HOLD').length,refused:cases.filter(c=>gate(c)==='REFUSED').length,auto:cases.filter(c=>gate(c)==='AUTO').length,baselineErrors:23,gateErrors:0,minutesSaved:184};
