const SESSION_KEY='ovel_test_user';
const TEST_NAME='박수현';
const TEST_PASSWORD='0902';

export const auth={
  login(name,password){
    const cleanName=String(name||'').trim();
    const cleanPassword=String(password||'').trim();
    if(cleanName!==TEST_NAME||cleanPassword!==TEST_PASSWORD){
      return {ok:false,message:'이름 또는 비밀번호가 올바르지 않습니다.'};
    }
    const user={id:'local-test-user',name:TEST_NAME,mode:'local-test'};
    sessionStorage.setItem(SESSION_KEY,JSON.stringify(user));
    return {ok:true,user};
  },
  logout(){sessionStorage.removeItem(SESSION_KEY)},
  current(){
    try{return JSON.parse(sessionStorage.getItem(SESSION_KEY))}catch{return null}
  },
  require(){return Boolean(this.current())}
};
