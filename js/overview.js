/* Tổng quan: các thẻ tóm tắt và gợi ý trong ngày. */
function overviewRender(){
  const sl=S.sleep.slice().sort(byDateDesc)[0];
  const tips=[];
  if(sl){
    const sc=sleepScore(sl);
    $('#ovSleep').textContent=fmtDur(dur(sl));
    $('#ovSleepSub').textContent='Điểm '+sc.tot+' · '+level(sc.tot);
    tips.push(sleepAdvice(sl,sc)[0]);
  }else{$('#ovSleep').textContent='Chưa có';$('#ovSleepSub').textContent='Ghi đêm ngủ đầu tiên';}
  const td=today(),meals=S.meals.filter(m=>m.date===td),kcal=sum(meals.map(m=>m.kcal)),goal=S.goals.kcal;
  $('#ovFood').textContent=kcal+' kcal';
  $('#ovFoodSub').textContent='Mục tiêu '+goal+' kcal · '+(goal>=kcal?'còn '+(goal-kcal):'vượt '+(kcal-goal));
  tips.push(kcal===0?'Hôm nay bạn chưa ghi bữa nào. Thêm bữa sáng để theo dõi calo cả ngày.':kcal>goal?'Hôm nay bạn đã vượt mục tiêu calo, bữa tới nên chọn món nhẹ.':'Bạn còn khoảng '+(goal-kcal)+' kcal cho hôm nay.');
  const mm=today().slice(0,7),tx=S.tx.filter(t=>t.date.startsWith(mm));
  const inc=sum(tx.filter(t=>t.type==='in').map(t=>t.amount)),exp=sum(tx.filter(t=>t.type==='out').map(t=>t.amount));
  $('#ovMoney').textContent=vnd(inc-exp);
  $('#ovMoneySub').textContent=inc?'Đã chi '+Math.round(exp/inc*100)+'% thu nhập':'Chưa có khoản thu';
  if(S.pantry.length){const ck=cookableList();tips.push(ck.full.length?'Với nguyên liệu đang có, bạn nấu được '+ck.full.length+' món. Xem tab Thực đơn.':'Nguyên liệu hiện có chưa đủ cho món nào. Xem danh sách cần mua ở tab Thực đơn.');}
  tips.push($('#budgetHint').textContent||'Ghi thu chi để xem kế hoạch tháng này.');
  $('#ovTips').innerHTML=tips.map(t=>'<li>'+esc(t)+'</li>').join('');
}
