import bpy, math, random
from mathutils import Vector
from pathlib import Path
OUT=Path(__file__).resolve().parent
random.seed(9)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
scene.render.engine='CYCLES'; scene.cycles.samples=32; scene.cycles.use_denoising=False
scene.render.film_transparent=True
scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGBA'
scene.render.resolution_percentage=100
scene.render.threads_mode='FIXED';scene.render.threads=6
scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast'
world=bpy.data.worlds.new('Chrome studio environment');scene.world=world;world.use_nodes=True
nodes=world.node_tree.nodes;nodes.clear()
env=nodes.new('ShaderNodeTexEnvironment');env.image=bpy.data.images.load('/usr/share/blender/datafiles/studiolights/world/studio.exr')
bg=nodes.new('ShaderNodeBackground');bg.inputs['Strength'].default_value=.8
output=nodes.new('ShaderNodeOutputWorld');world.node_tree.links.new(env.outputs['Color'],bg.inputs['Color']);world.node_tree.links.new(bg.outputs[0],output.inputs[0])
def mat(name,color,metallic,roughness,coat=0,em=0):
 m=bpy.data.materials.new(name);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF')
 p.inputs['Base Color'].default_value=(*color,1);p.inputs['Metallic'].default_value=metallic;p.inputs['Roughness'].default_value=roughness
 p.inputs['Coat Weight'].default_value=coat;p.inputs['Coat Roughness'].default_value=.13
 if em:p.inputs['Emission Color'].default_value=(*color,1);p.inputs['Emission Strength'].default_value=em
 return m
silver=mat('Mirror polished molten silver',(.72,.77,.83),1,.115,.28)
acid=mat('Toxic acid chromate',(.48,.93,.018),.68,.16,.7,.07)
violet=mat('Iridescent violet chrome',(.18,.045,.48),.92,.13,.28)
obsidian=mat('Graphite chrome',(.055,.075,.09),.94,.12,.33)
def light(name,position,color,power,size,size_y=None):
 data=bpy.data.lights.new(name,'AREA');data.energy=power;data.color=color;data.shape='RECTANGLE';data.size=size;data.size_y=size_y or size
 ob=bpy.data.objects.new(name,data);bpy.context.collection.objects.link(ob);ob.location=position
 ob.rotation_euler=(-Vector(position)).to_track_quat('-Z','Y').to_euler()
light('Long studio softbox silver',(0,3.2,4.2),(1,.96,.9),900,6,1.05)
light('Hard acid rim',(-3.5,-1.8,2.5),(.49,1,.065),520,3.0,.55)
light('UV reflection',(3.8,1.2,2.6),(.58,.18,1),670,3.4,.6)
light('Blue white key',(.3,-3.5,3.3),(.77,.89,1),550,4.5,1.5)
light('Thin bright specular',(1.4,2.4,1.8),(.94,1,1),200,2.8,.2)
# Smooth variable-radius 3D swept mesh with oval cross sections. Coordinates are
# x,y,z,radius. Catmull-Rom interpolation gives real tapered organic silhouettes.
def sweep(name,pts,material,flatten=.72,sub=12,ring=18):
 arr=[Vector(x[:3]) for x in pts];rad=[x[3] for x in pts]
 path=[]
 for i in range(len(pts)-1):
  p0=arr[max(0,i-1)];p1=arr[i];p2=arr[i+1];p3=arr[min(len(arr)-1,i+2)]
  r0=rad[max(0,i-1)];r1=rad[i];r2=rad[i+1];r3=rad[min(len(arr)-1,i+2)]
  for j in range(sub):
   t=j/sub;tt=t*t;ttt=tt*t
   v=.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*tt+(-p0+3*p1-3*p2+p3)*ttt)
   r=.5*(2*r1+(-r0+r2)*t+(2*r0-5*r1+4*r2-r3)*tt+(-r0+3*r1-3*r2+r3)*ttt)
   path.append((v,max(.003,r)))
 path.append((arr[-1],rad[-1]))
 verts=[];faces=[]
 for i,(p,r) in enumerate(path):
  tangent=(path[min(len(path)-1,i+1)][0]-path[max(0,i-1)][0]).normalized()
  u=tangent.cross(Vector((0,0,1))).normalized()
  if u.length<.01:u=Vector((1,0,0))
  v=tangent.cross(u).normalized()
  for j in range(ring):
   a=j*2*math.pi/ring;verts.append(p+u*(r*math.cos(a))+v*(r*flatten*math.sin(a)))
 for i in range(len(path)-1):
  for j in range(ring):
   a=i*ring+j;b=i*ring+(j+1)%ring;c=(i+1)*ring+(j+1)%ring;d=(i+1)*ring+j;faces.append((a,b,c,d))
 faces.append(tuple(reversed(range(ring))));faces.append(tuple((len(path)-1)*ring+j for j in range(ring)))
 mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.update();ob=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(ob);ob.data.materials.append(material)
 for f in mesh.polygons:f.use_smooth=True
 return ob
def pair(name,pts,material,flatten=.72):
 sweep(name+' left',pts,material,flatten);sweep(name+' right',[(-x,y,z,r) for x,y,z,r in pts],material,flatten)
def ball(name,loc,scale,material):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=36,ring_count=20,location=loc);ob=bpy.context.object;ob.name=name;ob.scale=scale;ob.data.materials.append(material)
 for f in ob.data.polygons:f.use_smooth=True
# A wide pointed Y2K chrome frame with organic sickles, acid channels, drops.
pair('Outer chrome crescent',[(-.1,.97,.04,.008),(-.78,.79,.06,.10),(-1.74,.65,.10,.19),(-2.56,.33,.13,.29),(-3.22,.72,.08,.36),(-3.43,1.14,.02,.13),(-3.24,1.68,-.03,.008)],silver,.82)
pair('Outer melting blade',[(-3.54,1.25,.02,.005),(-3.21,.81,.25,.19),(-3.21,.14,.35,.25),(-2.98,-.42,.22,.29),(-2.35,-.73,.08,.22),(-1.43,-.82,.04,.11),(-.64,-.91,.10,.008)],silver,.86)
pair('Lower chrome flare',[(-3.71,-.82,.06,.005),(-3.30,-.04,.12,.14),(-3.12,-.60,.25,.24),(-2.80,-.94,.23,.19),(-2.64,-1.45,.11,.08),(-2.63,-1.77,.12,.006)],silver)
pair('Acid upper vein',[(-.77,.92,.03,.004),(-1.58,.83,.30,.062),(-2.47,.58,.30,.11),(-2.91,.68,.31,.14),(-3.12,1.00,.20,.05),(-3.24,1.18,.11,.005)],acid,.60)
pair('Acid inner hook',[(-3.23,.18,.46,.02),(-2.84,-.24,.35,.13),(-2.26,-.45,.34,.12),(-1.69,-.69,.19,.08),(-1.05,-.98,.14,.005)],acid,.83)
pair('Violet lower thorn',[(-3.50,-.84,-.03,.008),(-3.10,-.40,-.06,.12),(-2.80,-.83,.08,.14),(-2.30,-.93,.11,.08),(-1.60,-.88,.1,.006)],violet)
pair('Dripping green filament',[(-2.94,-.36,.31,.07),(-2.85,-.66,.32,.13),(-2.88,-1.0,.29,.08),(-2.91,-1.34,.28,.057),(-2.91,-1.52,.28,.093),(-2.90,-1.65,.28,.005)],acid,1)
pair('Hollow metallic spear',[(-1.94,-.80,.09,.10),(-2.12,-1.05,.19,.12),(-2.04,-1.40,.08,.065),(-2.06,-1.63,-.03,.004)],silver,.87)
for X in [-3.06,3.06]:
 ball('Acid suspended drop',(X,-1.5,.15),(.115,.17,.10),acid)
for X in [-1.55,1.55]:
 ball('Mercury suspended drop',(X,-1.06,.09),(.07,.12,.07),silver)
# Lower central chrome sigil kept away from exact logo center.
sweep('Crown spear',[(-.34,1.05,.04,.012),(0,.99,.13,.13),(.34,1.05,.04,.012)],silver)
sweep('Crown needle',[(0,.98,.1,.09),(0,1.25,.11,.09),(0,1.60,.02,.005)],silver)
sweep('Acid lower needle',[(0,-.99,.02,.005),(0,-1.12,.15,.09),(0,-1.28,.09,.004)],acid)
bpy.ops.object.camera_add(location=(0,0,12));cam=bpy.context.object;cam.rotation_euler=(0,0,0);cam.data.type='ORTHO';cam.data.ortho_scale=8.15;scene.camera=cam
scene.render.resolution_x=1080;scene.render.resolution_y=550;scene.render.filepath=str(OUT/'chrome-sigil.png')
bpy.ops.render.render(write_still=True)
# Second asset: a molten metal/acid rivulet, intended to live under product image.
for ob in list(bpy.data.objects):
 if ob.type=='MESH':bpy.data.objects.remove(ob,do_unlink=True)
sweep('Liquid main ribbon',[(-5,.39,.05,.01),(-3.8,.25,.27,.12),(-2.7,.18,.27,.22),(-1.47,.27,.39,.19),(-.2,.12,.30,.26),(1.2,.16,.4,.22),(2.5,.25,.31,.19),(4,.20,.12,.12),(5,.38,.03,.005)],silver,.8,sub=20)
sweep('Acid surface tension',[(-4.95,.42,.12,.006),(-3.68,.29,.34,.06),(-2.7,.25,.49,.12),(-1.1,.31,.54,.08),(.36,.20,.54,.14),(1.62,.22,.57,.1),(3.1,.28,.41,.1),(4.84,.38,.15,.005)],acid,.72,sub=20)
sweep('Obsidian dark rippling highlight',[(-3.5,.15,.34,.004),(-2.58,.01,.48,.06),(-1.46,.11,.52,.083),(-.16,.0,.48,.08),(1.5,.05,.5,.05),(3.4,.22,.32,.004)],obsidian,.68)
for i,(x,depth) in enumerate([(-3.25,.7),(-1.92,1.1),(-.37,.78),(1.02,1.30),(2.39,.87),(3.74,.52)]):
 matl=acid if i%2 else silver
 sweep('Tapered molten drip '+str(i),[(x,.20,.23,.17),(x+.08,-.12,.35,.12),(x+.12,-depth*.57,.29,.065),(x+.08,-depth*.88,.24,.067),(x+.06,-depth,.21,.005)],matl,.9,sub=14)
 if i in [1,3,4]:ball('Surface tension bead',(x+.05,-depth-.12,.19),(.075,.11,.075),matl)
cam.data.ortho_scale=10.4;cam.location=(0,-.37,12)
scene.render.resolution_x=1200;scene.render.resolution_y=250;scene.render.filepath=str(OUT/'acid-drip.png')
bpy.ops.render.render(write_still=True)
