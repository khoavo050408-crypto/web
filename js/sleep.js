/* Giấc ngủ: tính điểm, gợi ý, hiển thị. */
const toMin=t=>{const p=t.split(':').map(Number);return p[0]*60+p[1];};
const dur=e=>((toMin(e.wake)-toMin(e.bed))+1440)%1440;
const bedAdj=t=>{const m=toMin(t);return m<720?m+1440:m;};
const fmtDur=m=>{const h=Math.floor(m/60),r=m%60;return r?h+' giờ '+r+' phút':h+' giờ';};
function sleepScore(e){
  const h=dur(e)/60;
  const d=h>=7&&h<=9?50:h<7?50*Math.max(0,1-(7-h)/4):50*Math.max(0,1-(h-9)/3);
  const prev=S.sleep.filter(x=>x.date<e.date).sort(byDateDesc).slice(0,7);
  let c=20;
  if(prev.length){
    const avg=sum(prev.map(x=>bedAdj(x.bed)))/prev.length;
    const diff=Math.abs(bedAdj(e.bed)-avg);
    c=25*Math.max(0,1-Math.max(0,diff-30)/120);
  }
  const r=e.rating/5*25;
  return{tot:Math.round(d+c+r),d:Math.round(d),c:Math.round(c),r:Math.round(r),h:h,n:prev.length};
}
const level=t=>t>=85?'Rất tốt':t>=70?'Tốt':t>=50?'Trung bình':'Cần cải thiện';
function sleepAdvice(e,sc){
  const a=[];
  if(sc.h<6)a.push('Bạn ngủ dưới 6 giờ. Thử đi ngủ sớm hơn 30 đến 45 phút trong vài đêm tới.');
  else if(sc.h<7)a.push('Thời lượng hơi thiếu so với mức 7 đến 9 giờ. Đi ngủ sớm hơn khoảng 30 phút sẽ giúp.');
  else if(sc.h<=9)a.push('Thời lượng ngủ nằm trong mức khuyến nghị.');
  else a.push('Bạn ngủ hơn 9 giờ. Nếu vẫn thấy mệt, hãy kiểm tra giờ giấc và chất lượng giấc ngủ.');
  if(sc.n&&sc.c<15)a.push('Giờ đi ngủ lệch nhiều so với thường ngày. Giữ giờ ngủ cố định giúp đồng hồ sinh học ổn định.');
  if(e.rating<=2)a.push('Bạn thức dậy khá mệt. Hạn chế cà phê sau 14 giờ và tắt màn hình điện thoại 30 phút trước khi ngủ.');
  return a;
}
function sleepRender(){
  const list=S.sleep.slice().sort(byDateDesc);
  const el=$('#sleepLast');
  if(!list.length){el.innerHTML='<p class="empty">Chưa có dữ liệu. Ghi giấc ngủ đầu tiên ở bên dưới.</p>';}
  else{
    const e=list[0],sc=sleepScore(e);
    const rows=[['Thời lượng',sc.d,50],['Đều đặn',sc.c,25],['Cảm giác',sc.r,25]].map(r=>
      '<div class="row"><span>'+r[0]+'</span><div class="meter"><i style="width:'+Math.round(r[1]/r[2]*100)+'%"></i></div><small>'+r[1]+'/'+r[2]+'</small></div>').join('');
    el.innerHTML='<div class="score"><span class="n">'+sc.tot+'</span><span class="pill'+(sc.tot<50?' bad':'')+'">'+level(sc.tot)+'</span><span class="hint" style="margin:0">'+fmtD(e.date)+' · '+e.bed+' đến '+e.wake+' · '+fmtDur(dur(e))+'</span></div>'+rows+
      '<ul class="advice">'+sleepAdvice(e,sc).map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>'+
      '<p class="hint">Điểm gồm 50 điểm thời lượng, 25 điểm giờ đi ngủ đều đặn so với 7 đêm trước, 25 điểm cảm giác khi thức dậy.</p>';
  }
  const days=last7();
  const vals=days.map(d=>{const e=S.sleep.find(x=>x.date===d);return e?Math.round(dur(e)/6)/10:null;});
  $('#sleepChart').innerHTML=barChart({label:'Số giờ ngủ 7 ngày gần đây',vals:vals,labels:days.map(wdOf),max:12,ticks:[0,4,8,12],tfmt:t=>t+'h',vfmt:v=>v+'h',band:[7,9],low:v=>v<6});
  $('#sleepList').innerHTML=list.length?list.slice(0,14).map(e=>{
    const sc=sleepScore(e);
    return '<li><div class="main"><b>'+fmtD(e.date)+' · '+fmtDur(dur(e))+'</b><span>'+e.bed+' đến '+e.wake+' · điểm '+sc.tot+(e.note?' · '+esc(e.note):'')+'</span></div><button class="link" data-del="sleep" data-id="'+e.id+'" type="button" aria-label="Xóa ngày '+fmtD(e.date)+'">Xóa</button></li>';
  }).join(''):'<li class="empty">Chưa có nhật ký nào.</li>';
}
