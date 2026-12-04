const acailandiaFeesNav=cashierNav;
cashierNav=function(){return acailandiaFeesNav()+`<button data-cashier-view="neighborhoods" class="${state.cashier.view==='neighborhoods'?'active':''}"><span class="admin-nav-icon">⌖</span><span class="nav-full">Bairros e taxas</span><span class="nav-short">Taxas</span></button>`};
const acailandiaFeesRender=renderCashierPanel;
renderCashierPanel=function(){
 if(state.cashier.view!=='neighborhoods')return acailandiaFeesRender.apply(this,arguments);
 $('#app').innerHTML=cashierLayout(neighborhoodsView(),'Bairros e taxas');bindCashierV2();bindNeighborhoods();
 const form=$('#neighborhoods-form');
 if(form){const handler=form.onsubmit;form.onsubmit=async event=>{await handler(event);if(state.cashier.view==='neighborhoods')renderCashierPanel()}}
};
const acailandiaFeesBind=bindCashierV2;
bindCashierV2=function(){acailandiaFeesBind.apply(this,arguments);document.querySelectorAll('[data-cashier-view="neighborhoods"]').forEach(button=>button.onclick=async()=>{button.disabled=true;try{await loadBranchNeighborhoodFees();state.cashier.view='neighborhoods';renderCashierPanel()}catch(error){toast(error.message);button.disabled=false}})};
const acailandiaFeesAdminRender=renderAdmin;
renderAdmin=function(){if(/^\/caixa(?:\/|$)/.test(location.pathname)&&state.cashier.view==='neighborhoods')return renderCashierPanel();return acailandiaFeesAdminRender.apply(this,arguments)};
