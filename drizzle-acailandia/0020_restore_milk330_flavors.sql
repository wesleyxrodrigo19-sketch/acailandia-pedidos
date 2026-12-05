-- Restaura somente o produto que perdeu todos os vínculos de sabores.
UPDATE products SET selected_complement_ids_json=(
 SELECT selected_complement_ids_json FROM products WHERE id=13 AND category='Milk shake'
),updated_at=CURRENT_TIMESTAMP
WHERE id=12 AND category='Milk shake' AND name='Milk 330 ml'
AND (selected_complement_ids_json IS NULL OR selected_complement_ids_json='[]');
