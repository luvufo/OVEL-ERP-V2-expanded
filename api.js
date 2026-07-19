export const API_BASE_URL='';
export async function api(path,options={}){
 if(!API_BASE_URL) throw new Error('API 주소가 설정되지 않았습니다. 현재는 브라우저 저장 모드입니다.');
 const res=await fetch(`${API_BASE_URL}${path}`,{headers:{'Content-Type':'application/json',...(options.headers||{})},...options});
 if(!res.ok) throw new Error(`API 오류 ${res.status}`);return res.status===204?null:res.json();
}
