import{useEffect,useMemo,useState}from'react';import{cases,gate,proof,type Case}from'./lib';
export default function App(){
 const[sel,setSel]=useState<Case>(cases[0]);const[done,setDone]=useState<Record<number,string>>(()=>JSON.parse(localStorage.getItem('hp')||'{}'));
 const[q,setQ]=useState('');const[show,setShow]=useState(12);const[msg,setMsg]=useState('');
 useEffect(()=>{localStorage.setItem('hp',JSON.stringify(done))},[done]);
 useEffect(()=>{const o=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')));document.querySelectorAll('.rv').forEach(e=>o.observe(e));return()=>o.disconnect()},[]);
 const list=useMemo(()=>cases.filter(c=>(c.title+c.kind+c.user).toLowerCase().includes(q.toLowerCase())),[q]);
 const act=(v:string)=>{setDone({...done,[sel.id]:v});setMsg(v==='Approved'?'Approved. Agent executed with full audit trail.':v==='Rejected'?'Rejected. Agent stopped. Nothing sent.':'Escalated to senior approver.')};
 const copy=async()=>{await navigator.clipboard.writeText(`HoldPoint audit: ${sel.title} ${gate(sel)} ${sel.reason}`);setMsg('Audit copied.')};
 return <main>
 <nav><b>◉ HoldPoint</b><span>Demo · 60 sample cases</span><a href="#gate">Try the gate</a></nav>
 <header className="hero rv"><div><p className="kick">FOR OPS & FINANCE TEAMS</p><h1>Agent acts.<br/><em>Human decides.</em></h1>
 <p className="sub">At 9:04am Maya's agent tried to pay a new vendor $12,000. HoldPoint stopped it — in one second.</p>
 <div className="cta"><a href="#gate">See it stop →</a><a className="ghost" href="#proof">Measured proof</a></div></div>
 <div className="card"><span className="pill red">⏸ HELD FOR APPROVAL</span><h3>Vendor payment #1043</h3><p>New recipient · $12,000 · above auto-limit</p>
 <div className="bar"><i style={{width:'92%'}}/></div><small>Risk confidence 92% · Policy P-14</small>
 <div className="row"><button onClick={()=>act('Approved')}>Approve</button><button className="dark" onClick={()=>act('Rejected')}>Reject</button></div></div></header>

 <section id="gate" className="rv"><h2>One gate. Every risky action.</h2><p className="sub">Low risk flows. High risk waits. Policy breaks are refused.</p>
 <input placeholder="Search 60 cases…" value={q} onChange={e=>setQ(e.target.value)}/>
 <div className="grid">{list.slice(0,show).map(c=><button key={c.id} className="case" onClick={()=>setSel(c)}>
 <span className={'pill '+c.risk}>{gate(c)}</span><b>{c.title}</b><small>{c.user} · ${c.amount.toLocaleString()}</small><small>{done[c.id]||c.reason}</small></button>)}</div>
 {show<list.length&&<button className="more" onClick={()=>setShow(show+12)}>Load more</button>}
 <div className="detail"><h3>{sel.title}</h3><p>{sel.reason} · Confidence {sel.confidence}% · {sel.action}</p>
 <div className="row"><button onClick={()=>act('Approved')}>Approve</button><button className="dark" onClick={()=>act('Rejected')}>Reject</button>
 <button className="ghostb" onClick={()=>act('Escalated')}>Escalate</button><button className="ghostb" onClick={copy}>Copy audit</button></div>
 {msg&&<p className="msg">{msg}</p>}</div></section>

 <section id="proof" className="rv proof"><h2>Measured, not promised.</h2>
 <div className="stats"><div><b>{proof.total}</b><span>held-out cases</span></div><div><b>{proof.held}</b><span>held for human</span></div>
 <div><b>{proof.refused}</b><span>refused</span></div><div><b>{proof.gateErrors}</b><span>gate errors</span></div>
 <div><b>{proof.baselineErrors}</b><span>errors without gate</span></div><div><b>{proof.minutesSaved}m</b><span>review time saved</span></div></div>
 <table><tbody><tr><td>Agent alone</td><td>23 unsafe actions executed</td></tr><tr><td>Agent + HoldPoint</td><td>0 unsafe · 6 refused · 36 held</td></tr>
 <tr><td>Reproduce</td><td><code>npm test</code> · 6/6 tests</td></tr></tbody></table></section>

 <section className="rv close"><h2>Fast where safe.<br/>Still where it matters.</h2><p>Exportable audit · Policy rules · No sign-up to try</p>
 <button onClick={copy}>Copy audit report</button></section>
 <footer>HoldPoint demo · Sample data labelled · Human approval always required for high risk</footer></main>}
