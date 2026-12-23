// Orthographic software renderer for the two Studio meshes. No driver or network required.
function houseRenderer(canvas) {
 const ctx=canvas.getContext('2d')
 let level=-1,geom
 // Rasterize against a depth buffer. A second orthographic pass supplies the sun map.
 function triangles(geo,pos,w,h,depth,faces) {
  const ix=geo.ix
  for(let k=0,j=0;k<geo.count;k++,j+=3){
   const a=ix[j]*3,b=ix[j+1]*3,c=ix[j+2]*3
   const x=pos[a],y=pos[a+1],z=pos[a+2],bx=pos[b]-x,by=pos[b+1]-y,dx=pos[c]-x,dy=pos[c+1]-y
   const det=bx*dy-by*dx
   if(Math.abs(det)<.002)continue
   const left=Math.max(0,Math.ceil(x+Math.min(0,bx,dx))),right=Math.min(w-1,Math.floor(x+Math.max(0,bx,dx)))
   const top=Math.max(0,Math.ceil(y+Math.min(0,by,dy))),bottom=Math.min(h-1,Math.floor(y+Math.max(0,by,dy)))
   if(right<left||bottom<top)continue
   const a1=dy/det,a2=-dx/det,b1=-by/det,b2=bx/det,d1=pos[b+2]-z,d2=pos[c+2]-z
   for(let row=top;row<=bottom;row++){
    let u=(left-x)*a1+(row-y)*a2,v=(left-x)*b1+(row-y)*b2,off=row*w+left
    for(let col=left;col<=right;col++,u+=a1,v+=b1,off++){
     if(u<-.000005||v<-.000005||u+v>1.000005)continue
     const q=z+u*d1+v*d2
     if(q>depth[off]){depth[off]=q;if(faces)faces[off]=k+1}
    }
   }
  }
 }
 const sunX=.36,sunZ=.46
 function load(data){
  const bytes=Uint8Array.from(atob(data.data),c=>c.charCodeAt(0))
  const count=data.triangles,n=data.vertices*3
  const v=new Int16Array(bytes.buffer,0,n),ix=new Uint16Array(bytes.buffer,2*n,count*3)
  const mat=bytes.subarray(2*n+count*6),pt=new Float32Array(n),temp=new Float32Array(n)
  const shadowScale=level?14:10,W=level?1600:1600,H=level?1580:1160
  const light=new Float32Array(W*H);light.fill(-100)
  const normals=new Float32Array(count*3)
  for(let i=0;i<n;i+=3){
   const x=pt[i]=((v[i]&65535)-1024)/256,y=pt[i+1]=v[i+1]/256,z=pt[i+2]=((v[i+2]&65535)-4096)/256
   temp[i]=(x+y*sunX+9)*shadowScale;temp[i+1]=(z+y*sunZ+21)*shadowScale;temp[i+2]=y
  }
  for(let i=0;i<count*3;i+=3){
   const a=ix[i]*3,b=ix[i+1]*3,c=ix[i+2]*3
   let u=pt[b]-pt[a],v=pt[b+1]-pt[a+1],w=pt[b+2]-pt[a+2],r=pt[c]-pt[a],s=pt[c+1]-pt[a+1],t=pt[c+2]-pt[a+2]
   let nx=v*t-w*s,ny=w*r-u*t,nz=u*s-v*r,L=Math.hypot(nx,ny,nz)||1
   normals[i]=nx/L;normals[i+1]=ny/L;normals[i+2]=nz/L
  }
  const geo={pt,ix,count,mat,temp,light,W,H,shadowScale,normals,palette:data.palette}
  triangles(geo,temp,W,H,light)
  return geo
 }
 const shades={GlassPanel:[124,165,175],PlanMasonry:[146,68,49],PlanPorch:[137,79,55],skin:[225,217,200],plinth:[59,66,63],WellFascia:[204,185,162]}
 function draw(view) {
  if(level!==view.level){level=view.level;geom=load(CUTAWAY[level])}
  const box=canvas.getBoundingClientRect()
  if(!box.height||!box.width)return
  const {pt,temp,ix,count,normals,mat,light,W,H,shadowScale,palette}=geom
  const colors=palette.map(([key,r,g,b])=>{
   if(key==='PlanStairs')return r>195?[186,119,71]:[133,70,40]
   if(key==='PlanCoping'||key==='WellGuard')return r>180?[155,92,57]:r>38?[104,58,39]:[47,40,34]
   if(key==='Built'&&r<35)return [41,57,61]
   return shades[key]||[r,g,b]
  })
  const sharp=view.fast?Math.min(1,790/box.width):Math.min(3,Math.max(2,devicePixelRatio||1),Math.sqrt(3650000/(box.width*box.height)))
  const w=Math.round(box.width*sharp),h=Math.round(box.height*sharp)
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  ctx.setTransform(1,0,0,1,0,0)
  const cos=Math.cos(view.angle),sin=Math.sin(view.angle),s=view.tilt,t=Math.sqrt(1-s*s)
  const depth=new Float32Array(w*h),which=new Uint32Array(w*h)
  depth.fill(-1000)
  let L=Infinity,R=-Infinity,T=Infinity,B=-Infinity
  for(let i=0;i<pt.length;i+=3){
   const x=pt[i],y=pt[i+1],z=pt[i+2],a=x*cos-z*sin,q=x*sin+z*cos,d=q*s-y*t
   temp[i]=a;temp[i+1]=d;temp[i+2]=q*t+y*s
   if(y<-2)continue
   L=Math.min(L,a);R=Math.max(R,a);T=Math.min(T,d);B=Math.max(B,d)
  }
  const avail=h-57*sharp
  const scale=Math.max(.5,Math.min((w-28*sharp)/(R-L),(avail-25*sharp)/(B-T)))*view.zoom
  const focus=view.focus
  const cx=focus?focus[0]*cos-focus[1]*sin:(R+L)/2
  const cy=focus?(focus[0]*sin+focus[1]*cos)*s-focus[2]*t:(B+T)/2
  const ox=w/2-cx*scale+view.x*sharp,oy=avail/2-cy*scale+view.y*sharp
  for(let i=0;i<pt.length;i+=3){temp[i]=temp[i]*scale+ox;temp[i+1]=temp[i+1]*scale+oy}
  triangles(geom,temp,w,h,depth,which)
  const lit=new Float32Array(count*3),types=new Uint8Array(count)
  for(let m=0;m<count;m++){
   const k=m*3,name=palette[mat[m]][0]
   let nx=normals[k],ny=normals[k+1],nz=normals[k+2]
   if((sin*nx+cos*nz)*t+ny*s<0){nx=-nx;ny=-ny;nz=-nz}
   let factor=.815+.12*ny+.19*Math.max(0,ny*.75-nx*.6-nz*.43)
   let [r,g,b]=colors[mat[m]]
   if(name==='floor_property')types[m]=1
   else if(name==='PlanPorch')types[m]=2
   else if(name==='Built'&&ny>.98&&pt[ix[k]*3+1]>8.95){r=44;g=64;b=69;factor=1}
   else if(name==='GlassPanel')factor=1.13
   else if(name==='PlanStairs'||name==='PlanCoping'||name==='WellGuard')factor*=1.06
   lit[k]=r*factor;lit[k+1]=g*factor;lit[k+2]=b*factor
  }
  const image=ctx.createImageData(w,h),rgba=image.data
  const inv=1/scale
  for(let row=0;row<h;row++){
   const b=(row-oy)*inv
   for(let col=0,off=row*w;col<w;col++,off++){
    const m=which[off]-1
    if(m<0)continue
    const k=m*3,d=depth[off],a=(col-ox)*inv,q=b*s+d*t,x=a*cos+q*sin,y=d*s-b*t,z=q*cos-a*sin
    let r=lit[k],g=lit[k+1],blue=lit[k+2]
    if(types[m]===1){
     if(level===0&&((x>106.55&&z>=19.91&&z<37.66)||(x>=86.5&&z>=47.97))){
      r=139;g=137;blue=128
     }else{
      const f=x*1.42,j=Math.floor(f),t=(z+j*7.413)/8.75,p=Math.floor(t)
      const seam=f-j<.022||t-p<.0016
      const grain=(((j*37091+p*11039) & 63)-31)*.25+1.8*Math.sin(f*123+Math.sin(z+j))
      const col=seam?-Math.min(22,scale*.32):grain
      r=189+col;g=148+col;blue=106+col
     }
    }else if(types[m]===2&&scale>32&&(x*1.56)%1<.032){r*=.72;g*=.68;blue*=.65}
    const xu=Math.round((x+y*sunX+9)*shadowScale),zu=Math.round((z+y*sunZ+21)*shadowScale)
    const at=zu*W+xu,lim=y+.22
    let attenuation=1
    if(light[at]>lim)attenuation-=.13
    if(light[at-1]>lim)attenuation-=.035
    if(light[at+1]>lim)attenuation-=.035
    if(light[at-W]>lim)attenuation-=.035
    if(light[at+W]>lim)attenuation-=.035
    if(types[m]===1){
     const reach=Math.max(2,Math.round(1.1*shadowScale))
     let near=0
     if(light[at-reach]>y+1)near++
     if(light[at+reach]>y+1)near++
     if(light[at+reach*W]>y+1)near++
     if(light[at-reach*W]>y+1)near++
     attenuation-=near*.013
    }
    const address=off<<2
    rgba[address]=r*attenuation;rgba[address+1]=g*attenuation;rgba[address+2]=blue*(.09+.91*attenuation);rgba[address+3]=255
   }
  }
  ctx.putImageData(image,0,0)
  if(view.labels){
   const taken=[]
   ctx.setTransform(sharp,0,0,sharp,0,0)
   ctx.font='600 13px Segoe UI,Arial';ctx.textAlign='center';ctx.textBaseline='middle'
   let items=[...FLOORS[level].labels]
   if(level)items.unshift(['Great room below',31.58,22.2],['Foyer below',28.4,42.72])
   for(let [tag,x,z] of items){
    tag=tag.replace(/Greatroom/i,'Great room').replace(/Saferoom/i,'Safe room').replace(/Bonusroom/i,'Bonus room')
    const a=((x*cos-z*sin)*scale+ox)/sharp,b=(((x*sin+z*cos)*s-1.25*t)*scale+oy)/sharp
    const len=ctx.measureText(tag).width+16
    if(a<len/2+1||a+len/2>box.width||b<13||b>box.height-65)continue
    if(taken.some(([u,v,l])=>Math.abs(u-a)<(len+l)/2+5&&Math.abs(b-v)<26))continue
    taken.push([a,b,len]);ctx.fillStyle='#173b30ef';ctx.beginPath();ctx.roundRect(a-len/2,b-11,len,22,5);ctx.fill()
    ctx.fillStyle='#fff';ctx.fillText(tag,a,b)
   }
  }
 }
 return draw
}
