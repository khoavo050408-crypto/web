/* Biểu đồ cột SVG dùng cho giấc ngủ và calo. */
function barChart(o){
  const W=340,H=180,L=34,R=8,T=16,B=26,iw=W-L-R,ih=H-T-B;
  const y=v=>T+ih-(v/o.max)*ih;
  let s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(o.label)+'">';
  if(o.band)s+='<rect x="'+L+'" y="'+y(o.band[1])+'" width="'+iw+'" height="'+(y(o.band[0])-y(o.band[1]))+'" class="band"/>';
  o.ticks.forEach(t=>{s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(t)+'" y2="'+y(t)+'" class="grid-l"/><text x="'+(L-6)+'" y="'+(y(t)+3)+'" text-anchor="end" class="ax">'+o.tfmt(t)+'</text>';});
  const n=o.vals.length,bw=iw/n;
  o.vals.forEach((v,i)=>{
    const x=L+i*bw+bw*0.2,w=bw*0.6;
    if(v!=null){
      s+='<rect x="'+x+'" y="'+y(v)+'" width="'+w+'" height="'+Math.max(0,y(0)-y(v))+'" rx="3" class="bar '+(o.low&&o.low(v)?'low':'')+'"/>';
      s+='<text x="'+(x+w/2)+'" y="'+(y(v)-4)+'" text-anchor="middle" class="val">'+o.vfmt(v)+'</text>';
    }
    s+='<text x="'+(x+w/2)+'" y="'+(H-8)+'" text-anchor="middle" class="ax">'+o.labels[i]+'</text>';
  });
  if(o.goal)s+='<line x1="'+L+'" x2="'+(W-R)+'" y1="'+y(o.goal)+'" y2="'+y(o.goal)+'" class="goal"/>';
  return s+'</svg>';
}
const last7=()=>{const t=today();return[6,5,4,3,2,1,0].map(i=>addDays(t,-i));};
