/* Thực đơn (dữ liệu): nguyên liệu, tên gọi khác và danh sách món. Thêm món mới ở mảng RECIPES. */
const nrm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/đ/g,'d').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
const ING={
  'trứng':['trung ga','trung vit'],'thịt heo':['thit lon','ba chi','ba roi','thit bam','thit nac','suon','heo'],
  'thịt bò':['bo'],'thịt gà':['uc ga','dui ga','ga'],'cá':['ca basa','ca thu','ca hoi','ca loc','ca ngu'],
  'tôm':[],'đậu hũ':['dau phu','tau hu'],'cà chua':[],'rau muống':[],'rau cải':['cai xanh','cai thia','cai ngot','cai'],
  'cà rốt':[],'khoai tây':[],'hành lá':['hanh'],'hành tây':[],'tỏi':[],'gừng':[],
  'nấm':['nam rom','nam huong','nam kim cham'],'gạo':['com'],'bún':[],'bánh phở':['pho'],
  'mì':['mi tom','mi goi','mi trung','my'],'bánh mì':[],'yến mạch':['oat','oats'],'sữa':['sua tuoi'],'chuối':[],'dưa leo':['dua chuot'],
  'bắp cải':['cai thao'],'thịt vịt':['vit'],'mực':[],'bí đỏ':['bi ngo'],'bí xanh':['bi dao'],'đậu bắp':[],'khoai lang':[],'ngô':['bap','bap ngo'],'cua':[],'giá đỗ':[],'xà lách':['salad']
};
const ALIAS=[];
Object.keys(ING).forEach(k=>{ALIAS.push([nrm(k),k]);ING[k].forEach(a=>ALIAS.push([a,k]));});
ALIAS.sort((a,b)=>b[0].length-a[0].length);
function canon(s){
  const n=nrm(s);if(!n)return null;
  const ex=ALIAS.find(a=>a[0]===n);if(ex)return ex[1];
  const pt=ALIAS.find(a=>(' '+n+' ').indexOf(' '+a[0]+' ')>=0);
  return pt?pt[1]:String(s).trim().toLowerCase();
}
/* [tên món, các bữa phù hợp, nguyên liệu chính, kcal, đạm, tinh bột, béo] — số liệu ước lượng cho một khẩu phần */
const RECIPES=[
['Trứng ốp la ăn với bánh mì',['Sáng'],['trứng','bánh mì'],380,16,40,17],
['Cháo trứng hành lá',['Sáng','Tối'],['gạo','trứng','hành lá'],320,12,48,8],
['Cháo thịt bằm',['Sáng','Tối'],['gạo','thịt heo','hành lá'],350,16,50,9],
['Yến mạch sữa chuối',['Sáng'],['yến mạch','sữa','chuối'],360,13,58,8],
['Phở gà',['Sáng','Trưa'],['bánh phở','thịt gà','hành lá'],420,26,52,10],
['Mì trứng cà chua',['Sáng','Tối'],['mì','trứng','cà chua'],430,16,62,13],
['Mì xào trứng rau cải',['Trưa','Tối'],['mì','trứng','rau cải'],500,18,68,16],
['Cơm chiên trứng',['Trưa','Tối'],['gạo','trứng','hành lá'],520,15,75,17],
['Canh cà chua trứng, cơm',['Trưa','Tối'],['cà chua','trứng','gạo'],430,18,62,12],
['Thịt kho trứng, cơm',['Trưa','Tối'],['thịt heo','trứng','gạo'],650,28,62,30],
['Cá kho, cơm',['Trưa','Tối'],['cá','gạo','hành lá'],520,32,62,14],
['Gà xào gừng, cơm',['Trưa','Tối'],['thịt gà','gừng','gạo'],560,38,62,15],
['Gà luộc, rau cải, cơm',['Trưa','Tối'],['thịt gà','rau cải','gạo'],520,40,55,12],
['Đậu hũ sốt cà chua, cơm',['Trưa','Tối'],['đậu hũ','cà chua','gạo'],480,22,62,16],
['Đậu hũ chiên tỏi, cơm',['Trưa','Tối'],['đậu hũ','tỏi','gạo'],450,20,60,15],
['Canh nấm đậu hũ, cơm',['Trưa','Tối'],['nấm','đậu hũ','gạo'],420,20,58,12],
['Rau cải xào nấm, cơm',['Trưa','Tối'],['rau cải','nấm','gạo'],400,12,64,10],
['Rau muống xào tỏi, cơm',['Trưa','Tối'],['rau muống','tỏi','gạo'],380,9,62,10],
['Bò xào hành tây, cơm',['Trưa','Tối'],['thịt bò','hành tây','gạo'],600,34,65,21],
['Nấm xào thịt bò, cơm',['Trưa','Tối'],['nấm','thịt bò','gạo'],580,32,62,20],
['Tôm rang, canh rau cải, cơm',['Trưa','Tối'],['tôm','rau cải','gạo'],480,32,58,10],
['Bún thịt xào dưa leo',['Trưa','Tối'],['bún','thịt heo','dưa leo'],540,24,70,17],
['Canh khoai tây cà rốt thịt, cơm',['Trưa','Tối'],['khoai tây','cà rốt','thịt heo','gạo'],560,22,82,17],
['Cá áp chảo, khoai tây',['Trưa','Tối'],['cá','khoai tây'],480,34,32,24],
['Gỏi dưa leo cà chua trứng luộc',['Tối','Ăn vặt'],['dưa leo','cà chua','trứng'],220,13,12,13],
['Chuối và sữa',['Ăn vặt','Sáng'],['chuối','sữa'],200,7,36,4],
['Trứng luộc',['Ăn vặt','Sáng'],['trứng'],140,12,1,10],
['Bắp cải xào trứng, cơm',['Trưa','Tối'],['bắp cải','trứng','gạo'],430,17,58,14],
['Thịt heo xào bắp cải, cơm',['Trưa','Tối'],['thịt heo','bắp cải','gạo'],560,24,62,22],
['Canh bí đỏ thịt bằm, cơm',['Trưa','Tối'],['bí đỏ','thịt heo','gạo'],480,20,70,12],
['Canh bí xanh tôm, cơm',['Trưa','Tối'],['bí xanh','tôm','gạo'],400,24,58,7],
['Mực xào hành tây, cơm',['Trưa','Tối'],['mực','hành tây','gạo'],480,30,62,10],
['Vịt kho gừng, cơm',['Trưa','Tối'],['thịt vịt','gừng','gạo'],640,34,62,26],
['Đậu bắp xào tỏi, cơm',['Trưa','Tối'],['đậu bắp','tỏi','gạo'],380,9,62,10],
['Giá đỗ xào thịt bò, cơm',['Trưa','Tối'],['giá đỗ','thịt bò','gạo'],560,32,60,18],
['Canh cua rau cải, cơm',['Trưa','Tối'],['cua','rau cải','gạo'],420,26,56,9],
['Salad xà lách trứng',['Tối','Ăn vặt'],['xà lách','trứng','cà chua'],230,13,10,15],
['Khoai lang luộc ăn với trứng',['Sáng'],['khoai lang','trứng'],280,14,33,10],
['Khoai lang luộc',['Sáng','Ăn vặt'],['khoai lang'],140,2,32,0],
['Ngô luộc',['Sáng','Ăn vặt'],['ngô'],130,4,29,2]
];
