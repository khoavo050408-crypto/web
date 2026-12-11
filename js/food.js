/* Ăn uống: tổng calo trong ngày, biểu đồ 7 ngày, danh sách bữa ăn. */
const FOODS=[['Phở bò',450,22,55,12],['Cơm tấm sườn',650,28,85,20],['Bánh mì thịt',350,15,42,13],['Bún chả',550,28,60,20],['Cơm gà',600,30,75,18],['Cá kho, cơm, canh rau',520,30,62,14],['Trứng ốp la (2 quả)',180,12,1,14],['Chuối',90,1,23,0],['Cà phê sữa đá',120,3,18,4]];
const MEALTYPES=['Sáng','Trưa','Tối','Ăn vặt'];
function foodRender(){
  const d=$('#fDate').value||today();
  const items=S.meals.filter(m=>m.date===d);
  const kcal=sum(items.map(m=>m.kcal)),p=sum(items.map(m=>+m.p||0)),c=sum(items.map(m=>+m.c||0)),f=sum(items.map(m=>+m.f||0));
  const goal=S.goals.kcal,pct=goal?kcal/goal:0,left=goal-kcal;
  $('#foodSummary').innerHTML=
    '<div class="score"><span class="n">'+kcal+'</span><span class="hint" style="margin:0">/ '+goal+' kcal</span></div>'+
    '<div class="meter'+(pct>1.1?' over':'')+'"><i style="width:'+Math.min(100,Math.round(pct*100))+'%"></i></div>'+
    '<p class="hint">'+(left>=0?'Còn '+left+' kcal trong mục tiêu.':'Vượt mục tiêu '+(-left)+' kcal.')+'</p>'+
    '<div class="stats" style="margin:12px 0 0"><div class="stat"><b>'+p+' g</b><span>Đạm</span></div><div class="stat"><b>'+c+' g</b><span>Tinh bột</span></div><div class="stat"><b>'+f+' g</b><span>Béo</span></div></div>';
  const days=last7();
  const vals=days.map(x=>{const m=S.meals.filter(y=>y.date===x);return m.length?sum(m.map(y=>y.kcal)):null;});
  const mx=Math.max(goal*1.25,...vals.map(v=>v||0))*1.1;
  const step=Math.ceil(mx/3/500)*500,top=step*3;
  $('#foodChart').innerHTML=barChart({label:'Calo mỗi ngày trong 7 ngày gần đây',vals:vals,labels:days.map(wdOf),max:top,ticks:[0,step,step*2,top],tfmt:t=>t,vfmt:v=>v,goal:goal,low:v=>v>goal*1.1});
  $('#mealList').innerHTML=items.length?MEALTYPES.map(t=>{
    const g=items.filter(m=>m.type===t);if(!g.length)return '';
    return '<h3>'+t+' · '+sum(g.map(m=>m.kcal))+' kcal</h3><ul class="list" style="margin-bottom:12px">'+g.map(m=>
      '<li><div class="main"><b>'+esc(m.name)+'</b><span>'+m.kcal+' kcal · đạm '+(m.p||0)+' g · tinh bột '+(m.c||0)+' g · béo '+(m.f||0)+' g</span></div><button class="link" data-del="meal" data-id="'+m.id+'" type="button" aria-label="Xóa '+esc(m.name)+'">Xóa</button></li>').join('')+'</ul>';
  }).join(''):'<p class="empty">Chưa có món nào trong ngày này.</p>';
}
