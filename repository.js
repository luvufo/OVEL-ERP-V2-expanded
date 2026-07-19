import {storage} from './storage.js';
const uid=()=>crypto.randomUUID?.()||`${Date.now()}-${Math.random().toString(16).slice(2)}`;
export const repo=(key)=>({
 all:()=>storage.get(key,[]),
 get:(id)=>storage.get(key,[]).find(x=>x.id===id),
 create:(data)=>{const rows=storage.get(key,[]);const row={...data,id:uid(),createdAt:new Date().toISOString(),updatedAt:new Date().toISOString()};rows.unshift(row);storage.set(key,rows);return row},
 update:(id,data)=>{const rows=storage.get(key,[]).map(x=>x.id===id?{...x,...data,id,updatedAt:new Date().toISOString()}:x);storage.set(key,rows);return rows.find(x=>x.id===id)},
 delete:(id)=>storage.set(key,storage.get(key,[]).filter(x=>x.id!==id))
});
export const customersRepo=repo('customers');
export const projectsRepo=repo('projects');
export const vendorsRepo=repo('vendors');
export const ordersRepo=repo('orders');
export const schedulesRepo=repo('schedules');
