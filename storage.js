const PREFIX='ovel_erp_v2_';
export const storage={
 get(key,fallback=[]){try{const v=localStorage.getItem(PREFIX+key);return v?JSON.parse(v):fallback}catch{return fallback}},
 set(key,value){localStorage.setItem(PREFIX+key,JSON.stringify(value));return value},
 remove(key){localStorage.removeItem(PREFIX+key)},
 exportAll(){const data={};['customers','projects','vendors','orders'].forEach(k=>data[k]=this.get(k,[]));data.exportedAt=new Date().toISOString();return data},
 importAll(data){['customers','projects','vendors','orders'].forEach(k=>{if(Array.isArray(data[k]))this.set(k,data[k])})}
};
