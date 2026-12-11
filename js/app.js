/* Khởi động: vẽ lại toàn trang, chuyển tab theo #hash, chạy lần đầu. */
function renderAll(){
  sleepRender();foodRender();moneyRender();menuRender();overviewRender();
  $('#demoBanner').hidden=!(S.sleep.concat(S.meals,S.tx).some(x=>x.demo)||S.pantryDemo);
  $('#kcalGoal').value=S.goals.kcal;
}
const VIEWS=['tong-quan','giac-ngu','an-uong','thuc-don','thu-chi'];
function route(){
  let h=location.hash.slice(1);if(VIEWS.indexOf(h)<0)h='tong-quan';
  document.querySelectorAll('.view').forEach(v=>{v.hidden=v.id!=='v-'+h;});
  document.querySelectorAll('.tabs a').forEach(a=>a.setAttribute('aria-current',a.getAttribute('href')==='#'+h?'page':'false'));
}
window.addEventListener('hashchange',route);


const t0=today();
$('#sDate').value=t0;$('#fDate').value=t0;$('#tDate').value=t0;
const nd=new Date();
$('#todayLabel').textContent=['Chủ nhật','Thứ hai','Thứ ba','Thứ tư','Thứ năm','Thứ sáu','Thứ bảy'][nd.getDay()]+', '+pad(nd.getDate())+'/'+pad(nd.getMonth()+1)+'/'+nd.getFullYear();
fillCats();save();renderAll();route();
