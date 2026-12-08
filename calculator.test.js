const assert=require('node:assert/strict');const {calculate,rectangleNest}=require('./calculator.js');
const p={material:'AC',thickness:10,area:100,length:1000,quantity:2,speed:1000,yieldPct:80,pierces:3,pierceSeconds:2,kgCost:20,hourCost:600,setup:1,extra:0,minimum:0,margin:20,tax:16,factor:1};
const r=calculate(p);assert.ok(Math.abs(r.weight-1.57)<1e-9);assert.ok(Math.abs(r.time-3.2)<1e-9);assert.ok(Math.abs(r.cost-71.25)<1e-9);assert.ok(Math.abs(r.sale-89.0625)<1e-9);
for(const patch of [{quantity:0},{quantity:2.5},{speed:-1},{margin:100},{kgCost:NaN},{pierces:-1},{yieldPct:101}])assert.throws(()=>calculate({...p,...patch}));
assert.equal(rectangleNest(100,100,20,20,0,0).count,25);console.log('Pruebas correctas');
