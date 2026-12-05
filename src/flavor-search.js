// Pesquisa local sem recriar os controles nem perder sabores selecionados.
const flavorSearchBaseLayer=layer;
layer=function(){
 const result=flavorSearchBaseLayer.apply(this,arguments);
 document.querySelectorAll('#overlay .rv-choice-section').forEach(section=>{
  const rows=[...section.querySelectorAll('[data-acai-group="flavor"],[data-acai-group="flavor_extra"],[data-product-flavor],[data-milk-flavor],[data-milk-main],[data-milk-extra]')];
  if(!rows.length||section.querySelector('input[type="search"]'))return;
  const fold=value=>String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR');
  const input=document.createElement('input');input.type='search';input.className='milk-flavor-search';input.placeholder='Pesquisar sabor…';input.setAttribute('aria-label','Pesquisar sabor');input.autocomplete='off';
  const empty=document.createElement('p');empty.className='muted';empty.textContent='Nenhum sabor encontrado.';empty.hidden=true;
  const header=section.querySelector('header');if(header)header.insertAdjacentElement('afterend',input);else section.prepend(input);section.append(empty);
  input.oninput=()=>{const term=fold(input.value.trim());let count=0;rows.forEach(row=>{const match=fold(row.dataset.acaiOption||row.dataset.productFlavor||row.dataset.milkFlavor||row.dataset.milkMain||row.dataset.milkExtra||row.textContent).includes(term);row.classList.toggle("hidden",!match);if(match)count++});empty.hidden=count>0};
 });
 return result;
};
