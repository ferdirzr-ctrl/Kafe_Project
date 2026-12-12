import { goto } from "$app/navigation";
const TOKEN_KEY="token",USER_KEY="user";
const browser=typeof window!=="undefined";
export const sesi=$state<{token:string|null;user:{email:string}|null}>({
  token:browser?localStorage.getItem(TOKEN_KEY):null,
  user:browser?JSON.parse(localStorage.getItem(USER_KEY)??"null"):null
});
export function simpanSesi(token:string,user:{email:string}){
  localStorage.setItem(TOKEN_KEY,token);localStorage.setItem(USER_KEY,JSON.stringify(user));
  sesi.token=token;sesi.user=user;
}
export function logout(){
  localStorage.removeItem(TOKEN_KEY);localStorage.removeItem(USER_KEY);
  sesi.token=null;sesi.user=null;goto("/login");
}
