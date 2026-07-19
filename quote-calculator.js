(function(global){
  'use strict';
  // 숫자가 비어 있거나 잘못된 경우 0으로 바꾸고 원 단위 정수로 안전하게 처리한다.
  function num(value){const n=Number(value);return Number.isFinite(n)?n:0}
  function wonInt(value){return Math.round(num(value))}

  // 판매가는 '원가 + 원가에 대한 마진액'이다. 150%면 원가의 2.5배가 된다.
  function calculateBase(cost,marginRate=150,vatRate=10,discount=0){
    cost=Math.max(0,wonInt(cost));marginRate=Math.max(0,num(marginRate));vatRate=Math.max(0,num(vatRate));discount=Math.max(0,wonInt(discount));
    const margin=wonInt(cost*marginRate/100);
    const supplyBeforeDiscount=cost+margin;
    const supply=Math.max(0,supplyBeforeDiscount-discount);
    const vat=wonInt(supply*vatRate/100);
    const total=supply+vat;
    const profit=supply-cost;
    return{cost,marginRate,margin,supplyBeforeDiscount,discount,supply,vat,total,profit,profitRate:total?profit/total*100:0};
  }

  // 한 품목의 네 가지 원가 합계에 수량을 곱한 뒤 품목별 마진을 적용한다.
  function calculateItem(item,vatRate=10){
    const quantity=Math.max(0,num(item.quantity));
    const material=Math.max(0,wonInt(item.material))*quantity;
    const labor=Math.max(0,wonInt(item.labor))*quantity;
    const outsource=Math.max(0,wonInt(item.outsource))*quantity;
    const other=Math.max(0,wonInt(item.other))*quantity;
    const base=calculateBase(material+labor+outsource+other,item.marginRate,vatRate,0);
    return{...base,quantity,material:wonInt(material),labor:wonInt(labor),outsource:wonInt(outsource),other:wonInt(other),unitSupply:quantity?wonInt(base.supply/quantity):0};
  }

  // 공통 비용은 정액 또는 품목 공급가액 대비 비율로 계산하며 할인만 차감한다.
  function calculateEstimate(items,costs,vatRate=10){
    const calculated=items.map(i=>calculateItem(i,vatRate));
    const sums=calculated.reduce((a,i)=>({material:a.material+i.material,labor:a.labor+i.labor,outsource:a.outsource+i.outsource,other:a.other+i.other,cost:a.cost+i.cost,margin:a.margin+i.margin,supply:a.supply+i.supply}),{material:0,labor:0,outsource:0,other:0,cost:0,margin:0,supply:0});
    let extras=0,discount=0;
    const calculatedCosts=(costs||[]).map(c=>{const value=c.mode==='percent'?wonInt(sums.supply*num(c.value)/100):Math.max(0,wonInt(c.value));if(c.isDiscount)discount+=value;else extras+=value;return{...c,calculated:value}});
    const supply=Math.max(0,sums.supply+extras-discount),vat=wonInt(supply*vatRate/100),total=supply+vat,profit=supply-sums.cost;
    const averageMargin=sums.cost?sums.margin/sums.cost*100:0;
    return{items:calculated,costs:calculatedCosts,...sums,averageMargin,extras,discount,supply,vat,total,profit,profitRate:total?profit/total*100:0,actualMargin:sums.cost?profit/sums.cost*100:0};
  }
  global.QuoteCalculator={num,wonInt,calculateBase,calculateItem,calculateEstimate};
})(window);
