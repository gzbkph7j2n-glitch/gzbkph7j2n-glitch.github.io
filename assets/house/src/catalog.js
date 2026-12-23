/* 栖居 · 家具目录与默认布置（阳光房别墅）
   模型全部来自 Poly Haven（CC0），见 ../LICENSES.md。单位：米；模型正面朝 +z。
   acts：轻点家具时能做的事；seats：坐/躺的位置（局部坐标，y=臀部高度）；stand：站着做事的位置（局部坐标，朝向家具）。 */
export const CAT={
 sofa:{name:'沙发',glb:'Sofa_01',cat:'坐具',acts:['sit'],seats:[{x:-.42,z:.02,y:.47},{x:0,z:.02,y:.47},{x:.42,z:.02,y:.47}]},
 armchair:{name:'扶手椅',glb:'modern_arm_chair_01',cat:'坐具',acts:['sit','read'],seats:[{x:0,z:-.02,y:.45}]},
 lounge:{name:'休闲椅',glb:'mid_century_lounge_chair',cat:'坐具',acts:['read','sit'],seats:[{x:0,z:-.04,y:.5}]},
 rocker:{name:'摇椅',glb:'Rockingchair_01',cat:'坐具',acts:['sit','read'],seats:[{x:0,z:.06,y:.5}],rock:true},
 ottoman:{name:'脚凳',glb:'Ottoman_01',cat:'坐具',acts:['sit'],seats:[{x:0,z:0,y:.6}]},
 chair:{name:'餐椅',glb:'dining_chair_02',cat:'坐具',acts:['sit','eat'],seats:[{x:0,z:.03,y:.5}]},
 bistro:{name:'庭院桌椅',glb:'outdoor_table_chair_set_01',cat:'坐具',acts:['sit','tea'],seats:[{x:-.05,z:-.52,y:.46,ry:Math.PI},{x:-.05,z:.62,y:.46}]},
 coffee:{name:'茶几',glb:'modern_coffee_table_01',cat:'桌柜',acts:[]},
 table:{name:'餐桌',glb:'wooden_table_02',cat:'桌柜',acts:[]},
 desk:{name:'书桌',glb:'small_wooden_table_01',cat:'桌柜',acts:[]},
 side:{name:'边几',glb:'side_table_01',cat:'桌柜',acts:[]},
 nightstand:{name:'床头柜',glb:'ClassicNightstand_01',cat:'桌柜',acts:[]},
 shelf:{name:'书架',glb:'wooden_bookshelf_worn',cat:'桌柜',acts:['browse'],stand:{x:0,z:.62}},
 dresser:{name:'衣柜',glb:'drawer_cabinet',cat:'桌柜',acts:['dress'],stand:{x:0,z:.6}},
 bed:{name:'床',glb:'GothicBed_01',cat:'床',acts:['lie','sit'],seats:[{x:-.32,z:-.05,y:.68,lie:1},{x:.36,z:-.05,y:.68,lie:1}],sit:[{x:.2,z:.85,y:.58}]},
 stove:{name:'炉灶',glb:'electric_stove',cat:'厨房',acts:['cook'],stand:{x:0,z:.68}},
 kettle:{name:'电水壶',glb:'vintage_electric_kettle',cat:'厨房',acts:['tea'],place:'top',stand:{x:0,z:.55}},
 teaset:{name:'茶具',glb:'tea_set_01',cat:'厨房',acts:['tea'],place:'top'},
 bowl:{name:'果盘',glb:'wooden_bowl_01',cat:'厨房',acts:[],place:'top'},
 plant1:{name:'琴叶榕',glb:'potted_plant_01',cat:'植物',acts:['water'],stand:{x:0,z:.75}},
 plant2:{name:'散尾葵',glb:'potted_plant_02',cat:'植物',acts:['water'],stand:{x:0,z:.7}},
 plant4:{name:'小盆栽',glb:'potted_plant_04',cat:'植物',acts:['water'],place:'top',stand:{x:0,z:.5}},
 anthurium:{name:'红掌',glb:'anthurium_botany_01',sub:'anthurium_botany_01_b',pot:1.55,cat:'植物',acts:['water'],stand:{x:0,z:.6}},
 calathea:{name:'孔雀竹芋',glb:'calathea_orbifolia_01',sub:'calathea_orbifolia_01_a',pot:1.6,cat:'植物',acts:['water'],stand:{x:0,z:.65}},
 fern:{name:'蕨',glb:'fern_02',sub:'fern_02_b',pot:1.7,cat:'植物',acts:['water'],stand:{x:0,z:.7}},
 planter:{name:'花槽',glb:'planter_box_01',cat:'植物',acts:['water'],stand:{x:0,z:.6},fill:'flower_gazania'},
 vase:{name:'陶瓶',glb:'ceramic_vase_03',cat:'摆件',acts:[],place:'top'},
 frame:{name:'相框',glb:'standing_picture_frame_01',cat:'摆件',acts:[],place:'top'},
 lamp:{name:'油灯',glb:'vintage_oil_lamp',cat:'灯',acts:['light'],place:'top',light:{y:.42,c:0xffb46b,i:2.2,d:5.5}},
 can:{name:'水壶',glb:'watering_can_metal_01',cat:'摆件',acts:[]},
 mirror:{name:'镜子',glb:'ornate_mirror_01',cat:'摆件',acts:['dress'],place:'wall',stand:{x:0,z:.7}},
 pendant:{name:'吊灯',glb:'modern_ceiling_lamp_01',cat:'灯',acts:['light'],place:'ceiling',light:{y:.42,c:0xffc98a,i:5,d:8}},
 fernbed:{name:'蕨丛',glb:'fern_02',sub:'fern_02_c',scale:1.5,cat:'植物',acts:['water'],outdoor:1,stand:{x:0,z:.9}},
 fernbed2:{name:'蕨丛',glb:'fern_02',sub:'fern_02_b',scale:1.35,cat:'植物',acts:['water'],outdoor:1,stand:{x:0,z:.9}},
 flowers:{name:'勋章菊',glb:'flower_gazania',sub:'flower_gazania_h_LOD0',scale:2.2,cat:'植物',acts:['water'],outdoor:1,stand:{x:0,z:.5}}
};
/* 「布置」里可以添加的（真实模型） */
export const ADDABLE=['plant1','plant2','anthurium','calathea','fern','planter','armchair','lounge','rocker','ottoman','chair','side','shelf','lamp','vase','frame','flowers','fernbed'];
const P=Math.PI;
/* 默认布置：floor 1/2；x,z 世界坐标；ry 朝向；y 可选（放在桌面上） */
export const LAYOUT=[
 // 客厅（一层西）
 {id:'sofa',f:1,x:-3.55,z:-4.4,ry:0},{id:'coffee',f:1,x:-3.55,z:-3.15,ry:P/2},{id:'armchair',f:1,x:-5.25,z:-2.75,ry:P/2},{id:'ottoman',f:1,x:-1.95,z:-2.7,ry:-P/2},
 {id:'side',f:1,x:-4.75,z:-4.62,ry:0},{id:'lamp',f:1,x:-4.75,z:-4.62,y:.55,ry:0},{id:'vase',f:1,x:-3.4,z:-3.1,y:.39,ry:0},
 {id:'shelf',f:1,x:-5.66,z:-.55,ry:P/2},{id:'plant2',f:1,x:-5.4,z:-4.55,ry:.4},{id:'pendant',f:1,x:-3.55,z:-3.1,y:1.83,ry:0},
 // 餐厨（一层东）
 {id:'stove',f:1,x:4.35,z:-4.55,ry:0},{id:'kettle',f:1,x:5.35,z:-4.6,y:.9,ry:-.3},{id:'bowl',f:1,x:3.55,z:-4.62,y:.9,ry:0},
 {id:'table',f:1,x:3.4,z:-1.15,ry:0},{id:'chair',f:1,x:2.95,z:-1.82,ry:0},{id:'chair',f:1,x:3.85,z:-1.82,ry:0},{id:'chair',f:1,x:2.95,z:-.48,ry:P},{id:'chair',f:1,x:3.85,z:-.48,ry:P},
 {id:'teaset',f:1,x:3.4,z:-1.15,y:.8,ry:0},{id:'pendant',f:1,x:3.4,z:-1.15,y:1.83,ry:0},{id:'plant4',f:1,x:5.62,z:-2.3,y:.9,ry:0},
 // 阳光房
 {id:'lounge',f:1,x:-4.55,z:3.95,ry:P*.82},{id:'rocker',f:1,x:-2.55,z:4.35,ry:P*1.1},{id:'bistro',f:1,x:1.85,z:3.55,ry:P/2},
 {id:'plant1',f:1,x:-5.05,z:4.95,ry:0},{id:'plant1',f:1,x:2.95,z:4.95,ry:2},{id:'plant2',f:1,x:-.15,z:5,ry:1},{id:'planter',f:1,x:1.2,z:5.05,ry:0},
 {id:'anthurium',f:1,x:-5.15,z:1.55,ry:0},{id:'calathea',f:1,x:2.95,z:1.6,ry:0},{id:'fern',f:1,x:-3.5,z:5.05,ry:0},{id:'can',f:1,x:.55,z:4.9,ry:.6},{id:'lamp',f:1,x:1.7,z:3.4,y:.72,ry:.4},{id:'side',f:1,x:-5.05,z:3.25,ry:.3},{id:'plant4',f:1,x:-5.05,z:3.25,y:.55,ry:0},
 // 二层卧室
 {id:'bed',f:2,x:-3.2,z:-3.85,ry:0},{id:'nightstand',f:2,x:-4.45,z:-4.68,ry:0},{id:'nightstand',f:2,x:-1.95,z:-4.68,ry:0},{id:'lamp',f:2,x:-4.45,z:-4.68,y:.7,ry:0},
 {id:'dresser',f:2,x:-5.68,z:-.9,ry:P/2},{id:'mirror',f:2,x:-5.86,z:.35,y:1.55,ry:P/2},{id:'plant2',f:2,x:-.75,z:.45,ry:2.4},{id:'armchair',f:2,x:-1.2,z:-1.2,ry:-P*.75},
 // 二层书房
 {id:'desk',f:2,x:3.9,z:.42,ry:P},{id:'chair',f:2,x:3.9,z:-.18,ry:P},{id:'frame',f:2,x:4.2,z:.45,y:.53,ry:P},{id:'shelf',f:2,x:5.66,z:-2.3,ry:-P/2},
 {id:'lounge',f:2,x:1.55,z:-1.3,ry:P*.3},{id:'plant1',f:2,x:5.4,z:.5,ry:1},{id:'pendant',f:2,x:3.6,z:-1.6,y:1.63,ry:0},
 // 花园
{id:'fernbed',f:1,x:-6.75,z:-3.9,ry:.3},{id:'fernbed2',f:1,x:-6.8,z:-1.4,ry:1.2},{id:'fernbed',f:1,x:-6.7,z:.6,ry:2},{id:'fernbed2',f:1,x:6.8,z:-3.8,ry:.5},{id:'fernbed',f:1,x:6.75,z:-2.2,ry:2.6},{id:'fernbed2',f:1,x:6.7,z:.8,ry:1},
 {id:'fernbed',f:1,x:-2.8,z:-5.9,ry:0},{id:'fernbed2',f:1,x:-.8,z:-5.9,ry:.7},{id:'fernbed',f:1,x:3.4,z:-5.9,ry:2.2},{id:'planter',f:1,x:-6.9,z:6.1,ry:P/2},{id:'planter',f:1,x:4.2,z:6.3,ry:-P/2},
 {id:'flowers',f:1,x:-5.2,z:8.4,ry:0},{id:'flowers',f:1,x:-3.6,z:8.7,ry:.4},{id:'flowers',f:1,x:.6,z:8.6,ry:-.3},{id:'flowers',f:1,x:2.4,z:8.3,ry:.2},{id:'flowers',f:1,x:-7.2,z:4.4,ry:1},{id:'flowers',f:1,x:6.4,z:4.2,ry:2},{id:'planter',f:1,x:4.6,z:2.3,ry:-P/2}
];
