"use strict";
// Analizador conservador: solo CIRCLE y LWPOLYLINE cerradas rectas.
// Contornos internos y externos se distinguen por inclusión; casos complejos requieren CAM.
function parseDXF(text,scale){
 const lines=text.replace(/\r/g,"").split("\n"), groups=[];for(let i=0;i+1<lines.length;i+=2){const k=Number(lines[i].trim());if(!Number.isInteger(k))throw Error("DXF ASCII inválido");groups.push([k,lines[i+1].trim()]);}
 let inEntities=false,entities=[],cur=null;
 for(let i=0;i<groups.length;i++){const [k,v]=groups[i];if(k===0&&v==="SECTION"){inEntities=groups[i+1]?.[0]===2&&groups[i+1]?.[1]==="ENTITIES";continue}if(k===0&&v==="ENDSEC"){inEntities=false;cur=null;continue}if(!inEntities)continue;if(k===0){cur={type:v,g:[]};entities.push(cur)}else if(cur)cur.g.push([k,v]);}
 if(!entities.length)throw Error("No hay entidades compatibles");
 let shapes=[];
 for(const e of entities){const get=k=>Number(e.g.find(x=>x[0]===k)?.[1]);if(e.type==="CIRCLE"){const x=get(10),y=get(20),r=get(40);if(![x,y,r].every(Number.isFinite)||r<=0)throw Error("Círculo inválido");shapes.push({area:Math.PI*r*r,length:2*Math.PI*r,point:[x+r,y],contains:(a,b)=>(a-x)**2+(b-y)**2<r*r});}
 else if(e.type==="LWPOLYLINE"){if(!(get(70)&1)||e.g.some(([k,v])=>k===42&&Number(v)!==0))throw Error("Polilínea abierta o con arcos; usar CAM");const pts=[];for(const [k,v] of e.g){if(k===10)pts.push([Number(v)]);if(k===20&&pts.length)pts.at(-1).push(Number(v))}if(pts.length<3||pts.some(p=>p.length!==2||!p.every(Number.isFinite)))throw Error("Polilínea inválida");let a=0,l=0;for(let i=0;i<pts.length;i++){const p=pts[i],q=pts[(i+1)%pts.length];a+=p[0]*q[1]-q[0]*p[1];l+=Math.hypot(p[0]-q[0],p[1]-q[1])}if(!a||!l)throw Error("Contorno degenerado");shapes.push({area:Math.abs(a)/2,length:l,point:pts[0],contains:(x,y)=>{let inside=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [a,b]=pts[i],[c,d]=pts[j];if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)inside=!inside}return inside}});}
 else throw Error("Entidad no admitida: "+e.type+"; usar CAM");}
 let area=0,length=0,outer=0;for(const s of shapes){const depth=shapes.filter(t=>t!==s&&t.area>s.area&&t.contains(...s.point)).length;if(depth===0)outer++;area+=s.area*(depth%2?-1:1);length+=s.length;}
 if(outer!==1||area<=0)throw Error("Se requiere una sola pieza con contornos válidos");return {area:area*scale*scale/100,length:length*scale,pierces:shapes.length};
}
async function importDXF(){const out=document.getElementById("dxfResult");try{const f=document.getElementById("dxf").files[0];if(!f||f.size>5e6)throw Error("Selecciona DXF ASCII de hasta 5 MB");const r=parseDXF(await f.text(),Number(document.getElementById("dxfUnit").value));out.textContent="Estimado: "+r.area.toFixed(3)+" cm², "+r.length.toFixed(3)+" mm, "+r.pierces+" contornos. No detecta cruces ni duplicados; verifica unidades y geometría en CAM.";if(confirm("¿Aplicar estos valores preliminares?")){document.getElementById("area").value=r.area.toFixed(6);document.getElementById("perimeter").value=r.length.toFixed(6);document.getElementById("pierce_count").value=r.pierces;recalc()}}catch(e){out.textContent=e.message}}
