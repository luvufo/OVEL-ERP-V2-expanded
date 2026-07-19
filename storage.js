const PREFIX='ovel_erp_v3_';
const KEYS=['customers','projects','vendors','orders','schedules','settings'];
export const storage={
 get(key,fallback=[]){try{const v=localStorage.getItem(PREFIX+key);return v?JSON.parse(v):fallback}catch{return fallback}},
 set(key,value){localStorage.setItem(PREFIX+key,JSON.stringify(value));return value},
 remove(key){localStorage.removeItem(PREFIX+key)},
 exportAll(){const data={};KEYS.forEach(k=>data[k]=this.get(k,k==='settings'?{}:[]));data.autoQuotes=this.getAutoQuotes();data.exportedAt=new Date().toISOString();data.version='3.0';return data},
 importAll(data){KEYS.forEach(k=>{if(k==='settings'&&data[k]&&typeof data[k]==='object')this.set(k,data[k]);else if(Array.isArray(data[k]))this.set(k,data[k])});if(Array.isArray(data.autoQuotes))localStorage.setItem('ovel-auto-quotes-v1',JSON.stringify(data.autoQuotes))},
 getAutoQuotes(){try{return JSON.parse(localStorage.getItem('ovel-auto-quotes-v1')||'[]')}catch{return []}}
};
