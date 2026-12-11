/* Sự kiện: gửi form, nút bấm, xóa mục. */
$('#sleepForm').addEventListener('submit',e=>{
  e.preventDefault();
  const date=$('#sDate').value,bed=$('#sBed').value,wake=$('#sWake').value;
  if(!date||!bed||!wake)return;
  S.sleep=S.sleep.filter(x=>x.date!==date);
  S.sleep.push({id:uid(),date:date,bed:bed,wake:wake,rating:+$('#sRate').value,note:$('#sNote').value.trim()});
  $('#sNote').value='';save();renderAll();
});
$('#foodForm').addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('#mName').value.trim();if(!name)return;
  S.meals.push({id:uid(),date:$('#fDate').value||today(),type:$('#mType').value,name:name,kcal:Math.round(+$('#mKcal').value)||0,p:+$('#mP').value||0,c:+$('#mC').value||0,f:+$('#mF').value||0});
  $('#mName').value='';$('#mKcal').value='';$('#mP').value=0;$('#mC').value=0;$('#mF').value=0;save();renderAll();
});
$('#txForm').addEventListener('submit',e=>{
  e.preventDefault();
  const amt=Math.round(+$('#tAmt').value),date=$('#tDate').value;
  if(!amt||!date)return;
  S.tx.push({id:uid(),type:$('#tType').value,cat:$('#tCat').value,amount:amt,date:date,note:$('#tNote').value.trim()});
  mon=date.slice(0,7);$('#tAmt').value='';$('#tNote').value='';save();renderAll();
});
$('#tType').addEventListener('change',fillCats);
$('#fDate').addEventListener('change',foodRender);
$('#kcalGoal').addEventListener('change',()=>{const v=Math.round(+$('#kcalGoal').value);if(v>=800&&v<=6000){S.goals.kcal=v;save();}renderAll();});
['bNeeds','bWants','bSave'].forEach(id=>$('#'+id).addEventListener('change',()=>{
  const b=S.goals.budget;
  b.needs=Math.max(0,Math.min(100,Math.round(+$('#bNeeds').value)||0));
  b.wants=Math.max(0,Math.min(100,Math.round(+$('#bWants').value)||0));
  b.save=Math.max(0,Math.min(100,Math.round(+$('#bSave').value)||0));
  save();renderAll();
}));
const shiftMon=n=>{const p=mon.split('-').map(Number);const d=new Date(p[0],p[1]-1+n,1);mon=d.getFullYear()+'-'+pad(d.getMonth()+1);moneyRender();};
$('#monPrev').addEventListener('click',()=>shiftMon(-1));
$('#monNext').addEventListener('click',()=>shiftMon(1));
$('#foodChips').innerHTML=FOODS.map((f,i)=>'<button type="button" class="chip" data-food="'+i+'">'+f[0]+'</button>').join('');
$('#foodChips').addEventListener('click',e=>{
  const b=e.target.closest('[data-food]');if(!b)return;
  const f=FOODS[+b.dataset.food];
  $('#mName').value=f[0];$('#mKcal').value=f[1];$('#mP').value=f[2];$('#mC').value=f[3];$('#mF').value=f[4];
});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-del]');if(!b)return;
  const k=b.dataset.del,id=b.dataset.id;
  if(k==='sleep')S.sleep=S.sleep.filter(x=>x.id!==id);
  if(k==='meal')S.meals=S.meals.filter(x=>x.id!==id);
  if(k==='tx')S.tx=S.tx.filter(x=>x.id!==id);
  save();renderAll();
});
$('#clearDemo').addEventListener('click',()=>{
  S.sleep=S.sleep.filter(x=>!x.demo);S.meals=S.meals.filter(x=>!x.demo);S.tx=S.tx.filter(x=>!x.demo);
  if(S.pantryDemo){S.pantry=[];S.pantryDemo=false;}
  save();renderAll();
});
