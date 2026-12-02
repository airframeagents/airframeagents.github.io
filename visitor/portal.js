"use strict";
const form=document.querySelector("form");
const field=document.getElementById("address");
const link=document.getElementById("open");
const message=document.getElementById("message");
const key="airframe-private-portal-v1";
function privateUrl(value){
  const u=new URL(value.trim());
  if(u.protocol!=="https:"||!/^([a-z0-9-]+\.)+ts\.net$/.test(u.hostname)||u.port!=="8443"||
    u.username||u.password||u.pathname!=="/"||u.search||u.hash) throw new Error("invalid");
  return u.href;
}
function show(value){
  const url=privateUrl(value);
  field.value=url;
  link.href=url;
  link.hidden=false;
  message.textContent="Dirección privada preparada. Conecta tu dispositivo a tu red privada antes de abrirla.";
}
form.addEventListener("submit",event=>{
  event.preventDefault();
  link.hidden=true;
  link.removeAttribute("href");
  try{
    show(field.value);
    try{localStorage.setItem(key,link.href);}catch{}
  }catch{message.textContent="Introduce exclusivamente la dirección HTTPS privada que muestra el instalador. No introduzcas contraseñas.";}
});
document.getElementById("forget").addEventListener("click",()=>{
  try{localStorage.removeItem(key);}catch{}
  field.value="";link.hidden=true;link.removeAttribute("href");
  message.textContent="Dirección eliminada de este navegador.";
});
try{const value=localStorage.getItem(key);if(value)show(value);}catch{}
