ALTER TABLE orders ADD COLUMN first_item_at TEXT;

-- Não existe horário histórico de lançamento dos itens antigos.
-- Inicia a contagem das comandas já ocupadas no momento da atualização.
UPDATE orders SET first_item_at=CURRENT_TIMESTAMP
WHERE table_number IS NOT NULL AND status NOT IN ('concluido','cancelado')
AND EXISTS(SELECT 1 FROM order_items WHERE order_id=orders.id);

CREATE TRIGGER table_first_item_insert AFTER INSERT ON order_items
BEGIN
  UPDATE orders SET first_item_at=COALESCE(first_item_at,CURRENT_TIMESTAMP)
  WHERE id=NEW.order_id AND table_number IS NOT NULL;
END;

CREATE TRIGGER table_first_item_transfer AFTER UPDATE OF order_id ON order_items
BEGIN
  UPDATE orders SET first_item_at=COALESCE(first_item_at,CURRENT_TIMESTAMP)
  WHERE id=NEW.order_id AND table_number IS NOT NULL;
END;
