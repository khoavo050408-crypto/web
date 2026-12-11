/* Hàm dùng chung: chọn phần tử, xử lý ngày, định dạng tiền, thoát ký tự HTML. */
const $=s=>document.querySelector(s);
const KEY='nhipsong.v1';
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>ymd(new Date());
const addDays=(s,n)=>{const [y,m,d]=s.split('-').map(Number);return ymd(new Date(y,m-1,d+n));};
const uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const vnd=n=>new Intl.NumberFormat('vi-VN').format(Math.round(n))+' ₫';
const fmtD=s=>s.slice(8)+'/'+s.slice(5,7);
const WD=['CN','T2','T3','T4','T5','T6','T7'];
const wdOf=s=>{const [y,m,d]=s.split('-').map(Number);return WD[new Date(y,m-1,d).getDay()];};
const sum=a=>a.reduce((x,y)=>x+y,0);
const byDateDesc=(a,b)=>a.date<b.date?1:a.date>b.date?-1:0;
