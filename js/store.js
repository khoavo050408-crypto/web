/* Dữ liệu: dữ liệu mẫu, đọc và ghi localStorage. Biến toàn cục S giữ toàn bộ dữ liệu. */
function seed(){
  const t=today();
  const o={sleep:[],meals:[],tx:[],goals:{kcal:2000,budget:{needs:50,wants:30,save:20}}};
  const bed=['23:10','23:40','00:20','23:00','23:30','01:00','23:15'];
  const wake=['06:30','06:45','07:00','06:20','06:40','08:00','06:30'];
  const rt=[4,3,3,4,4,2,4];
  for(let i=0;i<7;i++)o.sleep.push({id:uid(),date:addDays(t,i-6),bed:bed[i],wake:wake[i],rating:rt[i],note:'',demo:1});
  const base=[['Sáng','Phở bò',450,22,55,12],['Trưa','Cơm tấm sườn',650,28,85,20],['Tối','Cá kho, cơm, canh rau',520,30,62,14],['Ăn vặt','Cà phê sữa đá',120,3,18,4]];
  for(let i=0;i<7;i++){
    base.slice(0,i===0?2:4).forEach(b=>{
      const k=1+((i*7+b[2])%5-2)*0.05;
      o.meals.push({id:uid(),date:addDays(t,-i),type:b[0],name:b[1],kcal:Math.round(b[2]*k),p:b[3],c:b[4],f:b[5],demo:1});
    });
  }
  const ym=t.slice(0,7),td=Number(t.slice(8));
  const dt=d=>ym+'-'+pad(Math.min(d,td));
  [['in','Lương',15000000,1,'Lương tháng'],['out','Nhà ở',3500000,1,'Tiền thuê nhà'],['out','Tiết kiệm',2000000,2,'Gửi tiết kiệm'],
   ['out','Hóa đơn',650000,3,'Điện, nước, internet'],['out','Ăn uống',420000,4,'Đi chợ tuần'],['out','Đi lại',300000,5,'Xăng xe'],
   ['out','Ăn ngoài, cà phê',180000,7,'Cà phê với bạn'],['out','Mua sắm',700000,9,'Quần áo'],['out','Ăn uống',380000,11,'Đi chợ tuần'],
   ['out','Giải trí',250000,13,'Xem phim']].forEach(r=>o.tx.push({id:uid(),type:r[0],cat:r[1],amount:r[2],date:dt(r[3]),note:r[4],demo:1}));
  return o;
}
function load(){
  try{const r=localStorage.getItem(KEY);if(r){const o=JSON.parse(r);if(o&&o.sleep&&o.meals&&o.tx&&o.goals)return o;}}catch(e){}
  return seed();
}
let S=load();
if(!Array.isArray(S.pantry)){S.pantry=['trứng','cà chua','gạo','thịt gà','hành lá','rau cải'];S.pantryDemo=true;}
if(!Array.isArray(S.custom))S.custom=[];
function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
