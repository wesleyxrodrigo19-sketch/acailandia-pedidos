-- Sabores dos quatro milkshakes conforme foto confirmada pelo proprietário em 11/12/2026.
-- Não altera preços, disponibilidade de outros produtos ou itens já vendidos.
INSERT INTO acai_complements(group_id,name,price_cents,sort_order,is_active)
SELECT 'flavor',j.value,0,600+CAST(j.key AS INTEGER),1 FROM json_each('["Abacaxi","Abacaxi ao vinho","Ameixa","Amendoim","Beijinho","Brigadeiro","Cupuaçu","Chocomenta","Chocolate branco","Dois chocolates","Frutas vermelhas","Farinha láctea","Ganache","Ganache com Ovomaltine","Ganache com Leite Ninho","Ganache com Oreo","Ganache com Farinha Láctea","Ganache com Paçoca","Leite Ninho","Leite condensado","Maracujá","Morango","Oreo","Ouro Branco","Nutella","Nutella com Ovomaltine","Nutella com Leite Ninho","Nutella com Oreo","Nutella com Farinha Láctea","Nutella com Paçoca","Ovomaltine","Prestígio","Paçoca","Sonho de Valsa","Flocos","Diamante Negro","Bis","Kit Kat","Açaí com Farinha Láctea","Açaí com Morango","Açaí com Paçoca","Açaí com Nutella","Morango com Nutella","Morango com Ninho"]') j
WHERE NOT EXISTS(SELECT 1 FROM acai_complements c WHERE c.group_id='flavor' AND lower(c.name)=lower(j.value));
UPDATE products SET selected_complement_ids_json=(
 SELECT json_group_array(id) FROM (
  SELECT (SELECT MIN(c.id) FROM acai_complements c WHERE c.group_id='flavor' AND lower(c.name)=lower(j.value)) AS id,CAST(j.key AS INTEGER) AS position
  FROM json_each('["Abacaxi","Abacaxi ao vinho","Ameixa","Amendoim","Beijinho","Brigadeiro","Cupuaçu","Chocomenta","Chocolate branco","Dois chocolates","Frutas vermelhas","Farinha láctea","Ganache","Ganache com Ovomaltine","Ganache com Leite Ninho","Ganache com Oreo","Ganache com Farinha Láctea","Ganache com Paçoca","Leite Ninho","Leite condensado","Maracujá","Morango","Oreo","Ouro Branco","Nutella","Nutella com Ovomaltine","Nutella com Leite Ninho","Nutella com Oreo","Nutella com Farinha Láctea","Nutella com Paçoca","Ovomaltine","Prestígio","Paçoca","Sonho de Valsa","Flocos","Diamante Negro","Bis","Kit Kat","Açaí com Farinha Láctea","Açaí com Morango","Açaí com Paçoca","Açaí com Nutella","Morango com Nutella","Morango com Ninho"]') j
  UNION ALL
  SELECT c.id,1000+CAST(old.key AS INTEGER) FROM json_each(COALESCE(products.selected_complement_ids_json,'[]')) old JOIN acai_complements c ON c.id=old.value WHERE c.group_id<>'flavor'
  ORDER BY position
 )
),updated_at=CURRENT_TIMESTAMP
WHERE id IN (12,13,14,15) AND category='Milk shake';
