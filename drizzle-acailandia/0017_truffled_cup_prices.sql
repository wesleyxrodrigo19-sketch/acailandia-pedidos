-- Atualiza os preços dos tamanhos do copo trufado no cardápio Açailandia.
UPDATE products SET price_cents=3190, updated_at=CURRENT_TIMESTAMP
WHERE id=20 AND category='Copos trufados' AND name='Copo trufado 300 ml';

UPDATE products SET price_cents=3490, updated_at=CURRENT_TIMESTAMP
WHERE id=21 AND category='Copos trufados' AND name='Copo trufado 400 ml';

-- Os sabores ativos são produtos separados; 300 ml custa R$ 31,90 e o
-- tamanho de 400 ml acrescenta R$ 3,00, totalizando R$ 34,90.
UPDATE products SET price_cents=3190, complements_json='[{"name":"300 ml","price_cents":0,"max_quantity":1,"group_id":"size"},{"name":"400 ml","price_cents":300,"max_quantity":1,"group_id":"size"}]', updated_at=CURRENT_TIMESTAMP
WHERE category='Copos trufados' AND name IN (
  'Sensação','Surpresinha de Uva','Brownie Trufado','Cookies Oreo',
  'Ouro Branco','Ninhotella','Kit Kat Especial','Ovomaltine Black'
);
