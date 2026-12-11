/* Thực đơn (xử lý): chọn món theo nguyên liệu đang có, món nấu được, danh sách cần mua, món của tôi. */
let shuf=0;
const allRecipes=()=>RECIPES.concat(S.custom||[]);
const haveSet=()=>new Set(S.pantry.map(canon));
function covOf(r,have){const miss=r[2].filter(i=>!have.has(i));return{miss:miss,cov:1-miss.length/r[2].length};}
function menuDay(){
  const have=haveSet(),goal=S.goals.kcal,used=new Set(),out=[];
  [['Sáng',0.25],['Trưa',0.4],['Tối',0.35]].forEach(p=>{
    const t=p[0],tg=goal*p[1];
    const c=allRecipes().filter(r=>r[1].indexOf(t)>=0&&!used.has(r[0])).map(r=>{
      const o=covOf(r,have);
      return{r:r,miss:o.miss,cov:o.cov,sc:o.cov*100-Math.abs(r[3]-tg)/tg*40+r[2].length*3};
    }).filter(x=>x.cov>0).sort((a,b)=>b.sc-a.sc);
    const pick=c.length?c[shuf%Math.min(3,c.length)]:null;
    if(pick)used.add(pick.r[0]);
    out.push({type:t,pick:pick});
  });
  return out;
}
function cookableList(){
  const have=haveSet(),full=[],near=[];
  allRecipes().forEach(r=>{
    const o=covOf(r,have);
    if(!o.miss.length)full.push({r:r,miss:[]});
    else if(o.miss.length===1&&r[2].length>1)near.push({r:r,miss:o.miss});
  });
  return{full:full,near:near};
}
const macro=r=>r[3]+' kcal · đạm '+r[4]+' g · tinh bột '+r[5]+' g · béo '+r[6]+' g';
function menuRender(){
  $('#pantry').innerHTML=S.pantry.length?S.pantry.map((p,i)=>'<span class="tag">'+esc(p)+'<button type="button" data-rm="'+i+'" aria-label="Bỏ '+esc(p)+'">×</button></span>').join(''):'<span class="empty">Chưa có nguyên liệu nào. Nhập ở ô trên hoặc bấm gợi ý nhanh.</span>';
  const have=haveSet();
  $('#ingQuick').innerHTML=Object.keys(ING).filter(k=>!have.has(k)).map(k=>'<button type="button" class="chip" data-quick="'+esc(k)+'">+ '+esc(k)+'</button>').join('');
  $('#ingList').innerHTML=Object.keys(ING).map(k=>'<option value="'+esc(k)+'">').join('');
  if(!S.pantry.length){
    $('#menuDay').innerHTML='<p class="empty">Thêm nguyên liệu để nhận thực đơn gợi ý cho cả ngày.</p>';
    $('#shopList').innerHTML='<p class="empty">Chưa có gì để mua.</p>';
  }else{
    let tot=0;const shop=[];const unk=S.pantry.filter(p=>!ING[p]);
    let html=(unk.length?'<p class="miss" style="margin-bottom:8px">Chưa có món nào trong danh sách dùng: '+esc(unk.join(', '))+'. Bạn có thể thêm món của mình ở khung bên dưới.</p>':'')+menuDay().map(d=>{
      if(!d.pick)return '<div class="menu-row"><h3>'+d.type+'</h3><span class="empty" style="padding:0">Chưa có món trong danh sách dùng được nguyên liệu này. Thêm nguyên liệu khác hoặc món của bạn.</span></div>';
      const r=d.pick.r;tot+=r[3];
      d.pick.miss.forEach(m=>{if(shop.indexOf(m)<0)shop.push(m);});
      return '<div class="menu-row"><h3>'+d.type+'</h3><div class="head"><b>'+esc(r[0])+'</b><button class="btn ghost small" type="button" data-addmeal="'+allRecipes().indexOf(r)+'" data-mtype="'+d.type+'">Thêm vào nhật ký</button></div><span class="hint" style="margin:0">'+macro(r)+'</span>'+(d.pick.miss.length?'<span class="miss">Thiếu: '+esc(d.pick.miss.join(', '))+'</span>':'<span class="ok">✓ Đủ nguyên liệu</span>')+'</div>';
    }).join('');
    const goal=S.goals.kcal,pct=goal?tot/goal:0;
    html+='<p class="hint">Tổng khoảng <b>'+tot+' kcal</b> so với mục tiêu '+goal+' kcal.</p><div class="meter'+(pct>1.1?' over':'')+'" style="margin-top:6px"><i style="width:'+Math.min(100,Math.round(pct*100))+'%"></i></div>';
    $('#menuDay').innerHTML=html;
    $('#shopList').innerHTML=shop.length?'<div class="chips">'+shop.map(m=>'<span class="chip">'+esc(m)+'</span>').join('')+'</div>':'<p class="empty">Bạn đã đủ nguyên liệu cho thực đơn hôm nay.</p>';
  }
  const ck=cookableList();let h='';
  if(ck.full.length)h+='<h3>Đủ nguyên liệu</h3><ul class="list" style="margin-bottom:12px">'+ck.full.map(x=>'<li><div class="main"><b>'+esc(x.r[0])+'</b><span>'+esc(x.r[2].join(', '))+' · '+macro(x.r)+'</span></div></li>').join('')+'</ul>';
  if(ck.near.length)h+='<h3>Thiếu một nguyên liệu</h3><ul class="list">'+ck.near.map(x=>'<li><div class="main"><b>'+esc(x.r[0])+'</b><span class="miss">Thiếu: '+esc(x.miss[0])+'</span> <span>· '+macro(x.r)+'</span></div></li>').join('')+'</ul>';
  $('#cookable').innerHTML=h||'<p class="empty">Chưa có món nào đủ hoặc gần đủ nguyên liệu. Thêm nguyên liệu để thấy gợi ý.</p>';
  $('#myDishes').innerHTML=S.custom.length?'<ul class="list">'+S.custom.map((r,i)=>'<li><div class="main"><b>'+esc(r[0])+'</b><span>'+esc(r[2].join(', '))+' · '+macro(r)+'</span></div><button class="link" type="button" data-rmdish="'+i+'" aria-label="Xóa món '+esc(r[0])+'">Xóa</button></li>').join('')+'</ul>':'<p class="empty">Bạn chưa thêm món nào.</p>';
}
function addIng(text){
  String(text).split(/[,;\n]+/).forEach(x=>{
    const c=canon(x);
    if(c&&S.pantry.map(canon).indexOf(c)<0)S.pantry.push(c);
  });
  S.pantryDemo=false;save();renderAll();
}
$('#ingForm').addEventListener('submit',e=>{
  e.preventDefault();
  const v=$('#ingInput').value;if(!v.trim())return;
  $('#ingInput').value='';addIng(v);
});
$('#menuShuffle').addEventListener('click',()=>{shuf++;$('#menuMsg').textContent='';menuRender();});
$('#dishForm').addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('#dName').value.trim(),ing=[];
  $('#dIng').value.split(/[,;]+/).forEach(x=>{const c=canon(x);if(c&&ing.indexOf(c)<0)ing.push(c);});
  if(!name||!ing.length)return;
  const mv=$('#dMeal').value,meals=mv==='Trưa hoặc tối'?['Trưa','Tối']:[mv];
  S.custom.push([name,meals,ing,Math.round(+$('#dKcal').value)||0,+$('#dP').value||0,+$('#dC').value||0,+$('#dF').value||0]);
  ['#dName','#dIng','#dKcal'].forEach(s=>{$(s).value='';});
  $('#dP').value=0;$('#dC').value=0;$('#dF').value=0;
  save();renderAll();
  $('#menuMsg').textContent='Đã lưu món "'+name+'". Món sẽ được gợi ý khi bạn có đủ nguyên liệu chính.';
});
document.addEventListener('click',e=>{
  const rm=e.target.closest('[data-rm]');
  if(rm){S.pantry.splice(+rm.dataset.rm,1);S.pantryDemo=false;save();renderAll();return;}
  const rd=e.target.closest('[data-rmdish]');
  if(rd){S.custom.splice(+rd.dataset.rmdish,1);save();renderAll();return;}
  const q=e.target.closest('[data-quick]');
  if(q){addIng(q.dataset.quick);return;}
  const am=e.target.closest('[data-addmeal]');
  if(am){
    const r=allRecipes()[+am.dataset.addmeal],t=am.dataset.mtype;
    S.meals.push({id:uid(),date:today(),type:t,name:r[0],kcal:r[3],p:r[4],c:r[5],f:r[6]});
    save();renderAll();
    $('#menuMsg').textContent='Đã thêm "'+r[0]+'" vào bữa '+t.toLowerCase()+' hôm nay.';
  }
});
