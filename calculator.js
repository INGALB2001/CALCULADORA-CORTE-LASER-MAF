(function(root){
"use strict";
const density={AI:7.93,AC:7.85,AL:2.70};
function calculate(p){
 const positive=["thickness","area","length","quantity","speed","yieldPct"], nonnegative=["pierces","pierceSeconds","kgCost","hourCost","setup","extra","minimum","margin","tax"];
 for(const k of [...positive,...nonnegative,"factor"]) if(typeof p[k]!=="number"||!Number.isFinite(p[k])) throw Error("Dato inválido: "+k);
 for(const k of positive) if(p[k]<=0) throw Error("Debe ser positivo: "+k);
 for(const k of nonnegative) if(p[k]<0) throw Error("No puede ser negativo: "+k);
 if(!density[p.material]||!Number.isInteger(p.quantity)||!Number.isInteger(p.pierces)||p.yieldPct>100||p.margin>=100||p.factor<1) throw Error("Material, cantidad, perforaciones, aprovechamiento, margen o factor inválido");
 const weight=p.area*p.thickness/10*density[p.material]/1000*p.quantity;
 const consumed=weight/(p.yieldPct/100);
 const cut=p.length*p.quantity/p.speed, pierce=p.pierces*p.pierceSeconds*p.quantity/60;
 const time=(cut+pierce)*p.factor+p.setup;
 const material=consumed*p.kgCost,machine=time*p.hourCost/60,cost=material+machine+p.extra;
 const sale=Math.max(p.minimum,cost/(1-p.margin/100));
 return {weight,consumed,cut,pierce,time,material,machine,cost,sale,unit:sale/p.quantity,tax:sale*p.tax/100,total:sale*(1+p.tax/100),profit:sale-cost};
}
function rectangleNest(w,h,pw,ph,gap=0,edge=0){
 if(![w,h,pw,ph,gap,edge].every(Number.isFinite)||Math.min(w,h,pw,ph)<=0||gap<0||edge<0)throw Error("Dimensiones inválidas");
 const fit=(a,b)=>Math.max(0,Math.floor((w-2*edge+gap)/(a+gap)))*Math.max(0,Math.floor((h-2*edge+gap)/(b+gap)));
 const count=Math.max(fit(pw,ph),fit(ph,pw)); return {count,yieldPct:100*count*pw*ph/(w*h)};
}
const api={calculate,rectangleNest,density}; if(typeof module!=="undefined")module.exports=api;else root.MAF=api;
})(typeof globalThis!=="undefined"?globalThis:this);
