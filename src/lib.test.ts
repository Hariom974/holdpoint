import{describe,it,expect}from'vitest';import{cases,gate,proof}from'./lib';
describe('HoldPoint',()=>{it('60 cases',()=>expect(cases).toHaveLength(60));
it('blocked refused',()=>expect(cases.filter(c=>c.risk==='blocked').every(c=>gate(c)==='REFUSED')).toBe(true));
it('high held',()=>expect(cases.filter(c=>c.risk==='high').every(c=>gate(c)==='HOLD')).toBe(true));
it('low auto',()=>expect(cases.filter(c=>c.risk==='low').every(c=>gate(c)==='AUTO')).toBe(true));
it('proof sums',()=>expect(proof.held+proof.refused+proof.auto).toBe(60));
it('zero gate errors',()=>expect(proof.gateErrors).toBe(0));});
