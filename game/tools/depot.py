"""Offline production meshes for Transfer Hall. Run with Blender 4.3 in background.
Author in metres, Y up. Use Blender's bevel modifier and evaluated corner normals.
Pack the four meshes together with 16-bit indices and quantized vertex attributes.
"""
import bpy, math, json, struct, os
from mathutils import Vector as V
from math import pi, sin, cos
from pathlib import Path

bpy.ops.wm.read_factory_settings(use_empty=True)
dest=Path(__file__).resolve().parents[1]/'src/art/depot.glb'
doc={'asset':{'version':'2.0','generator':'SHIFTLINE / Blender '+bpy.app.version_string},
     'extensionsUsed':['KHR_mesh_quantization'],'extensionsRequired':['KHR_mesh_quantization'],
     'scene':0,'scenes':[{'nodes':[]}],'nodes':[],'meshes':[],'accessors':[],'bufferViews':[]}
binary=bytearray()
def store(records,fmt,ctype,kind,normal=False,bounds=False):
    while len(binary)%4: binary.append(0)
    a=struct.Struct('<'+fmt)
    view=dict(buffer=0,byteOffset=len(binary),byteLength=len(records)*a.size)
    if kind!='SCALAR': view.update(byteStride=a.size,target=34962)
    else: view.update(target=34963)
    acc=dict(bufferView=len(doc['bufferViews']),componentType=ctype,count=len(records),type=kind)
    if normal: acc['normalized']=True
    if bounds: acc.update(min=list(map(min,zip(*records))),max=list(map(max,zip(*records))))
    for values in records: binary.extend(a.pack(*values))
    doc['bufferViews'].append(view)
    doc['accessors'].append(acc)
    return len(doc['accessors'])-1

vertices=[]; indices=[]; seen={}
def vertex(p,n,uv,c):
    # Two-millimetre maximum storage step would lose small edges. Use ~0.12 mm.
    pos=tuple(round(v*8191) for v in p)
    unit=tuple(round(v*127) for v in n.normalized())
    tint=tuple(min(255,max(1,round(255*v))) for v in c)
    key=(pos,unit,tuple(round(v,5) for v in uv),tint)
    if key not in seen:
        seen[key]=len(vertices)
        vertices.append(key)
    indices.append((seen[key],))

def finish(name):
    # Remove collapsed triangles on the gathered top and tiny hardware bevels.
    triangles=[indices[i:i+3] for i in range(0,len(indices),3)]
    indices[:]=[v for tri in triangles if len({vertices[idx][0] for idx, in tri})==3 for v in tri]
    assert len(vertices)<65536
    pos,nor,uv,col=zip(*vertices)
    attrs={'POSITION':store(pos,'3h2x',5122,'VEC3',True,True),
           'NORMAL':store(nor,'3bx',5120,'VEC3',True),
           'TEXCOORD_0':store(uv,'2f',5126,'VEC2'),
           'COLOR_0':store(col,'3Bx',5121,'VEC3',True)}
    primitive={'attributes':attrs,'indices':store(indices,'H',5123,'SCALAR')}
    doc['scenes'][0]['nodes'].append(len(doc['nodes']))
    doc['nodes'].append({'mesh':len(doc['meshes']),'name':name,'scale':[32767/8191]*3})
    doc['meshes'].append({'name':name,'primitives':[primitive]})
    print(name,len(vertices),'vertices',len(indices)//3,'triangles')
    vertices.clear();indices.clear();seen.clear()

def rgb(c):
    return [((a/255+.055)/1.055)**2.4 for a in bytes.fromhex(c)]
def model(obj,c,bevel=0):
    if bevel:
        mod=obj.modifiers.new('Rolled edges','BEVEL')
        mod.width=bevel;mod.segments=2;mod.harden_normals=True;mod.limit_method='ANGLE'
        norm=obj.modifiers.new('Flat panels','WEIGHTED_NORMAL')
        norm.keep_sharp=True
    evaluated=obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
    m=evaluated.to_mesh()
    mat=obj.matrix_world.copy(); axes=mat.to_3x3().normalized()
    m.calc_loop_triangles()
    color=rgb(c)
    for tri in m.loop_triangles:
        norm=axes@tri.normal
        ix=max(range(3),key=lambda i:abs(norm[i]))
        for idx in tri.loops:
            vtx=m.loops[idx]
            n=axes@m.corner_normals[idx].vector
            p=mat@m.vertices[vtx.vertex_index].co
            uv=(p[2 if ix==0 else 0]*.87,p[2 if ix==1 else 1]*.87)
            k=(.84+.16*n.y)*(.76+.24*min(1,max(0,p.y)*1.7))
            vertex(p,n,uv,[v*k for v in color])
    evaluated.to_mesh_clear()
    data=obj.data
    bpy.data.objects.remove(obj,do_unlink=True)
    bpy.data.meshes.remove(data)

def box(c,xyz,size,bevel=0,rot=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=xyz)
    obj=bpy.context.object
    for v in obj.data.vertices: v.co=V([a*b for a,b in zip(v.co,size)])
    obj.rotation_euler.z=rot
    model(obj,c,bevel)

def tube(c,a,b,r,sides=12,bevel=0):
    a,b=V(a),V(b)
    bpy.ops.mesh.primitive_cylinder_add(vertices=sides,radius=r,depth=(b-a).length,location=(a+b)*.5)
    obj=bpy.context.object
    obj.rotation_mode='QUATERNION';obj.rotation_quaternion=(b-a).to_track_quat('Z','Y')
    model(obj,c,bevel)

rubber='232527';dark='343839';grey='858583';paint='d78923';iron='514d40';amber='ffae30';ivory='e3dfcb'
# Yard truck. An open driver's cage, twin lift channels, seat and steering column.
box(dark,(0,.43,0),(2.50,.42,1.16),.06)
box(paint,(-.83,.746,0),(1.00,.72,1.28),.112)
box(paint,(-1.02,.47,0),(.7,.43,1.26),.12)
box(dark,(-.69,1.065,0),(.84,.12,1.17),.05)
box(paint,(.56,.583,0),(1.39,.285,1.31),.029)
box(dark,(.22,.693,0),(1.04,.135,1.12),.025)
for s in [-1,1]:
    for i in range(7):
        box(iron,(-1.147+.071*i,.803,s*.644),(.041,.204,.013),0,-.24)
    box(ivory,(-.521,.842,s*.642),(.201,.108,.012))
    box(dark,(.089,.48,s*.607),(.53,.05,.22),.01)
    for i in range(5): box(grey,(-.11+.102*i,.508,s*.636),(.022,.013,.104))
    box(dark,(-1.313,.769,s*.43),(.055,.18,.213),.019)
    box('ae3923',(-1.347,.799,s*.43),(.027,.074,.184))
    box(amber,(-1.347,.723,s*.43),(.027,.063,.184))
    for x,r in [(-.896,.331),(.841,.42)]:
        def axle(z1,z2,radius,col,n=16,bev=0):
            tube(col,(x,r,z1*s),(x,r,z2*s),radius,n,bev)
        axle(.44,.724,r,rubber,24,.035)
        axle(.716,.736,r*.68,dark,20)
        axle(.73,.748,r*.50,'afa899',20,.012)
        axle(.744,.765,r*.35,iron)
        axle(.762,.805,r*.18,grey)
        for j in range(6):
            b=j*pi/3
            box(ivory,(x+.255*r*cos(b),r+.255*r*sin(b),s*.772),(.026,.026,.019))
        for j in range(20):
            b=j*pi/10
            box('272727',(x+r*cos(b),r+r*sin(b),s*.579),(.022,.042,.192),0,b)
    box(paint,(.86,.904,.552*s),(.87,.103,.406),.034)
    box(paint,(.453,.798,.552*s),(.29,.095,.39),.014,.69)
    tube(dark,(-.786,1.02,s*.535),(-.786,2.424,s*.535),.056,8)
    tube(dark,(.853,.866,s*.535),(.566,2.424,s*.535),.053,8)
    box(dark,(-.096,2.409,s*.539),(1.53,.124,.114),.018)
    box(iron,(.623,2.301,s*.545),(.154,.105,.17),.014)
    box(ivory,(.704,2.299,s*.545),(.017,.074,.144))
    for z in [.36,.475]: box(dark,(1.377,1.394,s*z),(.174,2.63,.067),.007)
    box(grey,(1.38,1.386,s*.412),(.068,2.51,.045))
    tube(grey,(1.342,.162,s*.231),(1.342,2.513,s*.231),.045,8)
    tube(iron,(1.342,.182,s*.231),(1.342,1.224,s*.231),.069,8)
    box(dark,(1.564,.59,s*.354),(.076,1.054,.122),.014)
    box(dark,(2.122,.101,s*.354),(1.19,.062,.122),.014)
    box(paint,(1.501,.86,s*.508),(.103,.724,.074))
    tube(dark,(.287,.77,s*.403),(.117,1.183,s*.403),.014,8)
    tube(dark,(.117,1.168,s*.403),(.097,1.224,s*.403),.034,8)
for i in range(7): box(dark,(-.73+.204*i,2.437,0),(.077,.048,1.031))
box(paint,(-.085,2.467,0),(1.514,.055,1.224),.022)
box(dark,(-.204,1.133,0),(.548,.154,.658),.061)
box(rubber,(-.49,1.425,0),(.132,.539,.642),.061,.151)
box(iron,(-.25,.956,0),(.264,.298,.457))
tube(dark,(.68,.727,0),(.427,1.331,0),.042)
tube(dark,(.436,1.281,0),(.413,1.334,0),.19,16,.008)
tube(dark,(-.518,2.433,-.372),(-.518,2.55,-.372),.116)
tube(amber,(-.518,2.55,-.372),(-.518,2.712,-.372),.082,12,.025)
for h in [.49,.793,1.198,2.652]:
    box(iron,(1.443,h,0),(.116,.091,1.029))
for i in range(6):box(dark,(1.458,.893,(i-2.5)*.148),(.067,.603,.025))
finish('YardLift')

# Exhaust rotor. Origin is the motor shaft so it can spin in its recess.
for j in range(7):
    a=2*pi*j/7
    u=V((cos(a),sin(a),0));v=V((-sin(a),cos(a),0))
    rows=[]
    for k in range(6):
        t=k/5
        rows.append([u*(.13+t*.83)+v*(.12*t*t+sign*(.075+.12*sin(t*2.57)))+V((0,0,sign*(.086-.062*t))) for sign in [-1,1]])
    for k in range(5):
        for i,j in [(0,0),(1,0),(1,1),(0,0),(1,1),(0,1)]:
            p=rows[k+i][j]
            vertex(p,V((0,0,1))-.29*v,(p.x,p.y),rgb('969c94' if j else '626962'))
tube(iron,(0,0,-.092),(0,0,.106),.222,20,.035)
tube('b4aaa0',(0,0,.092),(0,0,.135),.096,12)
finish('Impeller')

# Canvas stored on a timber skid. Rounded tensioned corners, weighted folds,
# hems, loose skirt and two compression straps. Fit the existing bounds.
def tarp(t,h):
    x,z=cos(t),sin(t)
    x=math.copysign(abs(x)**.32,x);z=math.copysign(abs(z)**.32,z)
    seams=math.exp(-((abs(x)-.597)/.064)**2)
    crease=.015*sin(t*16+2*h)+.02*cos(t*8-4*h)+.014*sin(t*28+h*3)+.009*cos(t*41-h*6)
    fold=.018*sin(h*18+t*2+sin(t*7)*1.7)
    k=(.966+(crease+fold)*(1-.67*h)-seams*.033+.053*(1-h)**4)
    k-=.038*max(0,(h-.935)/.065)**2
    y=.12+.87*h+.022*cos(6*t)*(1-h)**4+.014*sin(7*t)*h**3-seams*.017
    return V((k*.5*x,y,k*.5*z))
def cover(res,levels):
    near=levels>6
    # Equally spaced perimeter samples with extra subdivisions at radiused corners.
    def param(i):
        a=i*4/res
        f=a-int(a)
        return pi/2*(int(a)+math.atan2(f**3.2,(1-f)**3.2)*2/pi)
    def point(i,k):
        t=param(i)
        h=min(1,k/levels)
        p=tarp(t,h)
        if k==levels+1: p.x*=.905;p.z*=.905;p.y=1
        if k==levels+2: p.x=0;p.z=0;p.y=1.008
        return p
    rows={}
    for i in range(res+1):
        for k in range(levels+3):
            p=point(i,k)
            n=(point(i,min(levels+2,k+1))-point(i,max(0,k-1))).cross(point((i+1)%res,k)-point((i-1)%res,k)).normalized() if k<=levels else V((0,1,0))
            if k==levels+2:n=V((0,1,0))
            light=(.55+.45*min(1,.18+k/levels*1.44))*(.96+.07*sin(i*.51+k*.3))
            if k==1: light*=.7
            uv=(i/res*5,1-k/levels) if k<=levels else (p.x,p.z)
            rows[i,k]=(p,n,uv,[light,light,light])
    for k in range(levels+2):
        for i in range(res):
            for a,b in [(0,0),(0,1),(1,1),(0,0),(1,1),(1,0)]:
                vertex(*rows[i+a,k+b])
    for s in [-1,1]:
        for edge in [-1,1]:
            box('302f27',(.284*s,.541,.489*edge),(.034,.883,.016),.003 if near else 0)
            box('b6a477',(.284*s,.398,.505*edge),(.053,.062,.018),.005 if near else 0)
            box('49483f',(.284*s,.398,.516*edge),(.029,.037,.008))
        box('363931',(.284*s,.986,0),(.036,.023,.98),.004 if near else 0)
    for loc in [-.385,0,.385]:box('c4aa88',(loc,.047,0),(.103,.088,.94))
    box('cbac88',(0,.106,0),(.987,.058,.979),.008 if near else 0)
cover(68,15);finish('WaxedCanvas')
cover(28,6);finish('WaxedCanvasFar')

doc['buffers']=[{'byteLength':len(binary)}]
raw=json.dumps(doc,separators=(',',':')).encode()
raw+=b' '*(-len(raw)%4)
binary+=b'\0'*(-len(binary)%4)
dest.write_bytes(struct.pack('<4sII',b'glTF',2,28+len(raw)+len(binary))+struct.pack('<I4s',len(raw),b'JSON')+raw+struct.pack('<I4s',len(binary),b'BIN\0')+binary)
print(dest, dest.stat().st_size)
