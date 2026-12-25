# blender --background --factory-startup --python lumi.py
import bpy,os,math
from math import pi,sin,cos
from mathutils import Vector
os.chdir(os.path.dirname(os.path.abspath(__file__)))
bpy.ops.wm.read_factory_settings(use_empty=True)
def mat(name,c,metal=0,glow=0):
 m=bpy.data.materials.new(name);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF')
 color=tuple((int(c[i:i+2],16)/255)**2.2 for i in (0,2,4))+(1,)
 p.inputs['Base Color'].default_value=color;p.inputs['Metallic'].default_value=metal;p.inputs['Roughness'].default_value=.68
 if glow:p.inputs['Emission Color'].default_value=color;p.inputs['Emission Strength'].default_value=glow
 return m
moss=mat('Lichen wool','687650');deep=mat('Forest lining','344c38');face=mat('Velvet shadow','0f1c20');gold=mat('Brass','dbad5d',.52);shine=mat('Light','ffe4a2',0,3)
red=mat('Madder silk','bc3020');leather=mat('Chestnut leather','743d20');sole=mat('Soles','392720');pale=mat('Embroidery','efce91')
objects=[]
def add(name,m,bone):
 o=bpy.context.object;o.name=name;o.data.materials.append(m);objects.append(o)
 g=o.vertex_groups.new(name=bone);g.add([v.index for v in o.data.vertices],1,'REPLACE')
 for f in o.data.polygons:f.use_smooth=True
 return o
def blob(name,x,y,z,a,b,c,m,bone='Chest',rot=0):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=12,location=(x,y,z))
 o=add(name,m,bone);o.scale=(a,b,c);o.rotation_euler[1]=rot
def tube(name,x,y,z,a,b,h,m,bone='Chest'):
 bpy.ops.mesh.primitive_cone_add(vertices=24,radius1=a,radius2=b,depth=h,location=(x,y,z));return add(name,m,bone)
def ring(name,x,y,z,r,w,m,bone,vertical=False):
 bpy.ops.mesh.primitive_torus_add(major_segments=30,minor_segments=8,major_radius=r,minor_radius=w,location=(x,y,z),rotation=(pi/2 if vertical else 0,0,0));return add(name,m,bone)
for sign,lr in [(-1,'L'),(1,'R')]:
 x=sign*.132;b='Boot_'+lr
 tube('trousers',x,0,.305,.082,.083,.29,deep,b)
 blob('boot',x,-.044,.129,.117,.175,.112,leather,b)
 blob('outsole',x,-.049,.055,.119,.182,.048,sole,b)
 tube('cuff',x,0,.206,.098,.105,.097,leather,b)
 ring('welt',x,0,.252,.098,.012,gold,b)
 blob('sleeve',sign*.319,0,.66,.106,.125,.222,deep,'Arm_'+lr,-sign*.33)
 blob('gloves',sign*.388,-.028,.486,.088,.09,.106,leather,'Arm_'+lr)
tube('dress',0,0,.572,.354,.173,.485,moss)
ring('gold hem',0,0,.357,.346,.015,pale,'Chest')
for i in range(16):
 a=i*pi/8
 blob('seeds',sin(a)*.329,cos(a)*.329,.409,.014,.014,.026,pale)
blob('pack',0,.251,.65,.222,.127,.225,leather)
blob('flap',0,.32,.716,.208,.075,.11,sole)
blob('buckle',0,.398,.664,.036,.022,.034,gold)
blob('hood',0,.01,1.188,.475,.435,.47,moss,'Head')
blob('tip',0,.192,1.493,.27,.29,.19,moss,'Head')
blob('piping',0,-.264,1.138,.437,.233,.392,deep,'Head')
blob('mask',0,-.326,1.126,.403,.211,.352,face,'Head')
for x in (-.138,.138):blob('eye',x,-.525,1.13,.038,.029,.084,shine,'Head')
for i in range(2):ring('scarf',0,0,.807+i*.072,.292+i*.035,.074,red,'Chest')
blob('knot',-.302,.152,.849,.122,.108,.106,red)
blob('brooch',.11,-.344,.841,.055,.046,.055,gold)
b='Lantern';x=.425;y=-.08
ring('handle',x,y,.409,.068,.012,gold,b,True)
tube('cap',x,y,.34,.125,.043,.078,gold,b)
tube('flame',x,y,.206,.083,.083,.204,shine,b)
tube('base',x,y,.105,.114,.11,.043,gold,b)
for i in range(4):tube('cage',x+.09*sin(i*pi/2),y+.09*cos(i*pi/2),.214,.009,.009,.206,sole,b)
bpy.ops.object.select_all(action='SELECT');bpy.context.view_layer.objects.active=objects[0];bpy.ops.object.join()
body=bpy.context.object;body.name='Lumi';bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
arm=bpy.data.armatures.new('Lumi_8');rig=bpy.data.objects.new('Lumi_Rig',arm);bpy.context.collection.objects.link(rig)
bpy.context.view_layer.objects.active=rig;bpy.ops.object.mode_set(mode='EDIT')
def bone(name,loc,parent=None):
 b=arm.edit_bones.new(name);b.head=loc;b.tail=Vector(loc)+Vector((0,0,.16))
 if parent:b.parent=arm.edit_bones[parent]
bone('Root',(0,0,0));bone('Chest',(0,0,.38),'Root');bone('Head',(0,0,.89),'Chest')
for s,lr in [(-1,'L'),(1,'R')]:
 bone('Arm_'+lr,(s*.23,0,.795),'Chest');bone('Boot_'+lr,(s*.13,0,.399),'Root')
bone('Lantern',(.41,-.06,.436),'Arm_R')
bpy.ops.object.mode_set(mode='OBJECT')
body.parent=rig;body.modifiers.new('Skin','ARMATURE').object=rig
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('Lumi.blend'))
bpy.ops.export_scene.gltf(filepath=os.path.abspath('../assets/lumi.glb'),export_format='GLB',export_skins=True,export_yup=True,export_animations=False)
