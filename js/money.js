/* Thu chi: tổng theo tháng, kế hoạch 50/30/20, danh mục, giao dịch. */
const OUT={'Nhà ở':'needs','Ăn uống':'needs','Đi lại':'needs','Hóa đơn':'needs','Sức khỏe':'needs','Mua sắm':'wants','Giải trí':'wants','Ăn ngoài, cà phê':'wants','Tiết kiệm':'save'};
const INC=['Lương','Thưởng','Thu nhập khác'];
const GROUP={needs:'Thiết yếu',wants:'Mong muốn',save:'Tiết kiệm'};
let mon=today().slice(0,7);
function fillCats(){
  const t=$('#tType').value;
  $('#tCat').innerHTML=(t==='in'?INC:Object.keys(OUT)).map(c=>'<option>'+c+'</option>').join('');
}
function moneyRender(){
  const ym=mon.split('-').map(Number);
  $('#monLabel').textContent='Tháng '+ym[1]+'/'+ym[0];
  const list=S.tx.filter(t=>t.date.startsWith(mon)).sort(byDateDesc);
  const ins=list.filter(t=>t.type==='in'),outs=list.filter(t=>t.type==='out');
  const inc=sum(ins.map(t=>t.amount)),exp=sum(outs.map(t=>t.amount));
  $('#moneyStats').innerHTML=
    '<div class="stat"><b>'+vnd(inc)+'</b><span>Thu nhập</span></div><div class="stat"><b>'+vnd(exp)+'</b><span>Đã chi</span></div><div class="stat"><b>'+vnd(inc-exp)+'</b><span>Còn lại</span></div>';
  const g={needs:0,wants:0,save:0};
  outs.forEach(t=>{g[OUT[t.cat]||'wants']+=t.amount;});
  const B=S.goals.budget;
  $('#budget').innerHTML=['needs','wants','save'].map(k=>{
    const plan=inc*B[k]/100,pct=plan?g[k]/plan:0,over=k!=='save'&&g[k]>plan;
    return '<div class="row"><span>'+GROUP[k]+' '+B[k]+'%</span><div class="meter'+(over?' over':'')+'"><i style="width:'+Math.min(100,Math.round(pct*100))+'%"></i></div><small>'+vnd(g[k])+' / '+vnd(plan)+'</small></div>';
  }).join('');
  let hint;
  if(!inc)hint='Thêm khoản thu nhập để xem kế hoạch chi tiêu cho tháng này.';
  else{
    const room=inc*(B.needs+B.wants)/100-(g.needs+g.wants);
    const dim=new Date(ym[0],ym[1],0).getDate();
    const left=mon===today().slice(0,7)?dim-Number(today().slice(8))+1:0;
    if(room<0)hint='Bạn đã chi vượt kế hoạch '+vnd(-room)+' ở nhóm thiết yếu và mong muốn.';
    else if(left)hint='Còn '+vnd(room)+' có thể chi trong tháng, khoảng '+vnd(room/left)+' mỗi ngày trong '+left+' ngày còn lại.';
    else hint='Tháng này bạn chi ít hơn kế hoạch '+vnd(room)+'.';
  }
  $('#budgetHint').textContent=hint;
  const cats={};outs.forEach(t=>{cats[t.cat]=(cats[t.cat]||0)+t.amount;});
  const arr=Object.entries(cats).sort((a,b)=>b[1]-a[1]),mx=arr.length?arr[0][1]:1;
  $('#catBars').innerHTML=arr.length?arr.map(a=>
    '<div class="row"><span>'+esc(a[0])+'</span><div class="meter"><i style="width:'+Math.round(a[1]/mx*100)+'%"></i></div><small>'+vnd(a[1])+'</small></div>').join(''):'<p class="empty">Chưa có khoản chi nào trong tháng này.</p>';
  $('#txList').innerHTML=list.length?list.map(t=>
    '<li><div class="main"><b>'+esc(t.cat)+(t.note?' · '+esc(t.note):'')+'</b><span>'+fmtD(t.date)+'</span></div><span class="amt '+t.type+'">'+(t.type==='in'?'+':'−')+vnd(t.amount)+'</span><button class="link" data-del="tx" data-id="'+t.id+'" type="button" aria-label="Xóa giao dịch '+esc(t.cat)+'">Xóa</button></li>').join(''):'<li class="empty">Chưa có giao dịch nào trong tháng này.</li>';
  $('#bNeeds').value=B.needs;$('#bWants').value=B.wants;$('#bSave').value=B.save;
  const tot=B.needs+B.wants+B.save;
  $('#bSum').textContent='Tổng hiện tại: '+tot+'%'+(tot===100?'.':'. Nên cộng lại đủ 100%.');
}
