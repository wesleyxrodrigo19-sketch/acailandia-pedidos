const APP_HTML = __APP_HTML__;
const APP_CSS = __APP_CSS__;
const APP_JS = __APP_JS__;
const APP_MEDIA = __APP_MEDIA__;

// Produtos e complementos específicos da Açailandia PE.
const PRODUCT_SEED = [[1,"Monte sua marmita","Marmita 500ml","Açaí, cremes e acompanhamentos escolhidos até a capacidade da embalagem.",2600,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687247/202512032249_S6I4_.jpeg",1,0,0],[2,"Monte seu copo","Copo 300ml","Açaí, cremes e acompanhamentos escolhidos até a capacidade da embalagem.",2200,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3717671/17908253COPO300ML.jpg",1,0,1],[3,"Açaí na garrafa","Açaí na garrafa","500ml. Açaí batido com leite e cobertura de leite condensado.",2300,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3843615/3509ee45garr.jpeg",1,0,2],[4,"Pote de açaí 1 litro","Pote de açaí 1 litro","Açaí tradicional.",3000,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687242/thumb_202504051847_3RV4_.jpeg",0,0,3],[5,"Monte seu copo","Copo 400ml","Açaí, cremes e acompanhamentos escolhidos até a capacidade da embalagem.",2400,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687243/thumb_d6b0d1a2COPO300ML.jpg",0,0,4],[6,"Monte seu copo","Copo 500ml","Açaí, cremes e acompanhamentos escolhidos até a capacidade da embalagem.",2600,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687244/thumb_dd9845f9COPO300ML.jpg",0,0,5],[7,"Monte sua marmita","Marmita 750ml","Açaí, cremes e acompanhamentos escolhidos até a capacidade da embalagem.",3800,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687248/thumb_202512032310_XY9W_.jpeg",0,0,6],[8,"Monte sua marmita","Marmita 1 litro","Açaí, cremes e acompanhamentos escolhidos até a capacidade da embalagem.",4500,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687250/thumb_202512040009_4MCG_.jpeg",0,0,7],[9,"Escolha seu Milkshake","Milk-shake 330ml","Escolha seu sabor favorito.",1800,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687251/thumb_fd4f3118MILK.jpeg",0,0,8],[10,"Escolha seu Milkshake","Milk-shake 440ml","Escolha seu sabor favorito.",2000,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687252/thumb_f1934c6cMILK.jpeg",0,0,9],[11,"Brownie","Brownie com sorvete","Brownie recheado, duas bolas de sorvete, amendoim granulado e calda quente.",2000,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687253/thumb_202508292007_8UYO_.jpeg",0,0,10],[12,"Brownie","Brownie recheado","Brownie recheado.",800,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687254/thumb_507300f4val.jpeg",0,0,11],[13,"Lanches","Pastel de forno","Frango.",800,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687256/thumb_202507041943_2SRD_.jpeg",0,0,12],[14,"Lanches","Pastel de forno Carne seca","Carne seca, queijo e catupiry.",800,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3795766/thumb_f9675530Carne_seca.jpeg",0,0,13],[15,"Lanches","Pão Salsicha","Salsicha, molho, queijo, batata palha e catupiry.",800,null,"/media/menu-pao-salsicha.png",0,0,14],[16,"Lanches","Pão Hambúrguer","Carne de hambúrguer, presunto e queijo.",800,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3789975/thumb_81f382a7hamb.jpeg",0,0,15],[17,"Bebidas","Refrigerante Coca-Cola Lata 350ml","Lata 350ml.",600,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687257/thumb_202210200237_btcjxya1zoh.jpg",0,0,16],[18,"Bebidas","Refrigerante Coca Cola Zero Lata 350ml","Lata 350ml.",600,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687262/thumb_202601080004_b7yghpp2htq.jpeg",0,0,17],[19,"Bebidas","Fanta Laranja Lata 350ml","Lata 350ml.",600,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687269/thumb_202210211307_zym9dpas7in.jpg",0,0,18],[20,"Bebidas","Refrigerante Guaraná Antarctica Lata 350ml","Lata 350ml.",600,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687259/thumb_202302231327_s871e9d8h5.jpg",0,0,19],[21,"Bebidas","Cajuína São Geraldo","350ml.",600,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687260/thumb_202507071939_353H_.jpeg",0,0,20],[22,"Bebidas","Refrigerante Pepsi Garrafa 200ml","Garrafa 200ml.",300,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687258/thumb_202411121548_79td3oy0kov.png",0,0,21],[23,"Bebidas","Refrigerante Guaraná Antarctica 200ml","Embalagem 200ml.",300,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687265/thumb_202408301212_r4tx1h63gk.png",0,0,22],[24,"Bebidas","Guaraná Antarctica 1l","Embalagem 1l.",800,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687264/thumb_202210190235_7yak7flqtt9.jpg",0,0,23],[25,"Bebidas","Água mineral sem gás","500ml.",300,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687266/thumb_202104091802_WSPn_.jpeg",0,0,24],[26,"Bebidas","Água mineral com gás","500ml.",450,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687267/thumb_202104091807_QnVl_.jpeg",0,0,25],[27,"Bebidas","Refrigerante H2O Limoneto Pet 500ml","Garrafa 500ml.",650,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687263/thumb_202210192314_4txx6jh01yc.jpg",0,0,26],[28,"Bebidas","Suco de laranja","300ml.",500,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/3687268/thumb_202510172158_P0P8_.jpeg",0,0,27],[29,"Mentos","Mentos","Mentos.",1500,null,"/media/menu-mentos.png",0,0,28]];

const BLISS_PRODUCT_SEED=[[1,"Garrafinha trufada","Garrafinha trufada 300 ml","Açaí trufado: ninho, maracujá, Nutella, cookies, Oreo, morango ou café.",1999,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1789071935170blob.webp",1,0,0],[2,"Garrafinha trufada","Garrafinha trufada 500 ml","Garrafinha trufada de açaí.",3300,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1786994112355blob.webp",1,0,1],[3,"Garrafinha trufada","Garrafinha açaí zero & whey","Açaí zero trufado com pasta de amendoim e whey.",2290,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1787860115693blob.webp",1,0,2],[4,"Açaí","Monte seu açaí 300 g","Monte com seus acompanhamentos.",2100,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1786205416813blob.webp",1,0,3],[5,"Açaí","Monte seu açaí 500 g","Açaí com 5 acompanhamentos.",3400,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1786205430361blob.webp",1,0,4],[6,"Açaí","Monte seu açaí 1 kg","Açaí com 5 acompanhamentos.",6599,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1786205443947blob.webp",0,0,5],[7,"Copos trufados","Nuteninho com morango","Copo trufado com Nutella, creme de ninho, açaí e morango fresco. 300 ml.",2400,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1789072765010blob.webp",1,0,6],[8,"Copos trufados","Nuteninho com Oreo","Copo trufado com Nutella, creme de ninho, açaí e Oreo. 300 ml.",2400,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1785518921513blob.webp",0,0,7],[9,"Copos trufados","Nuteninho tradicional","Copo trufado com Nutella, creme de ninho e açaí. 300 ml.",2400,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1785519349421blob.webp",0,0,8],[10,"Milk shake","Milk shake 300 ml","Escolha seu sabor preferido.",1500,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1786205817961blob.webp",1,0,9],[11,"Milk shake","Milk shake 500 ml","Escolha seu sabor preferido.",1800,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1786205817961blob.webp",0,0,10],[12,"Milk shake","Milkshake na garrafa","Consulte sabores disponíveis.",1800,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1789072017755blob.webp",1,0,11],[13,"Barca de açaí","Barca de açaí 400 g","Monte a barca do seu jeito.",2990,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1789072467814blob.webp",1,0,12],[14,"Sorvetes Gellatos","Pavê italiano","Sorvete Gellato pavê italiano.",1000,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1785520631138blob.webp",0,0,13],[15,"Sorvetes Gellatos","Mousse de maracujá","Sorvete Gellato mousse de maracujá.",1000,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1785520741059blob.webp",0,0,14],[16,"Sorvetes Gellatos","Ninho trufado","Sorvete Gellato ninho trufado.",1000,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1785520795411blob.webp",0,0,15],[17,"Sorvetes Gellatos","Côco da Malásia","Sorvete Gellato côco da Malásia.",1000,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1785520876732blob.webp",0,0,16],[18,"Sorvetes Gellatos","Ovomaltine","Sorvete Gellato Ovomaltine.",1000,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1785520911074blob.webp",0,0,17],[19,"Sorvetes Gellatos","Morango recheado","Sorvete Gellato com pedaços de morango.",1000,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1785520973807blob.webp",0,0,18],[20,"Sorvetes Gellatos","Morango zero lactose","Sorvete Gellato zero lactose.",1000,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1785521020371blob.webp",0,0,19],[21,"Sorvetes Gellatos","Chocobrownie","Sorvete Gellato chocobrownie.",1000,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1785521061912blob.webp",0,0,20],[22,"Sorvetes Gellatos","Torta de limão","Sorvete Gellato torta de limão.",1000,null,"https://client-assets.anota.ai/produtos/6a6a55d96f09799abdc49170/-1785521093905blob.webp",0,0,21],[23,"Água mineral","Água mineral 500 ml","Água mineral sem gás.",350,null,"https://pedido.anota.ai/assets/item_no_image-DJEgmuUL.png",0,0,22]];

// Dados públicos conferidos no cardápio da Açailandia PE (RV Pedidos, 06/10/2026).
// Fotos e dados de contato podem ser definidos pelo administrador após a implantação.
const ACAILANDIA_PRODUCT_SEED=[
  [1,"Copos promocionais","Copo 1 — 300 ml","Açaí, leite condensado, leite em pó, granola e banana.",1890,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1834905/thumb_c51c7f19f060d541-7023-4bb8-bd70-51ec04205da2.jpeg",1,1,0],
  [2,"Copos promocionais","Copo 1 — 400 ml","Açaí, leite condensado, leite em pó, granola e banana.",2390,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1834905/thumb_c51c7f19f060d541-7023-4bb8-bd70-51ec04205da2.jpeg",0,1,1],
  [3,"Copos promocionais","Copo 2","Açaí, leite em pó, leite condensado e morango. Escolha o tamanho no pedido.",1890,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1834910/thumb_3b6e2c3666562f5f-ed57-4e5a-9ffc-3091de05fde0.jpeg",1,1,2],
  [4,"Copos promocionais","Copo 3","Açaí, leite condensado, morango e paçoca. Escolha o tamanho no pedido.",1890,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1834908/thumb_0415a4adIMG_3050.png",1,1,3],
  [5,"Copos promocionais","Copo 4","Açaí intercalado de creme de ninho, leite em pó e morango. Escolha o tamanho no pedido.",1890,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1834914/thumb_d235dde0IMG_3049.png",1,1,4],
  [6,"Monte seu combo pote","Combo açaí 500 ml","Escolha 1 creme, até 3 complementos grátis e até 10 extras pagos. Itens enviados separadamente para preservar a textura.",3990,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1853820/thumb_ea3096e4fc47c3c4-bd03-4369-8a1f-8be92962a6f4.jpeg",1,0,5],
  [7,"Monte seu combo pote","Combo açaí 1000 ml","Escolha 1 creme, até 3 complementos grátis e até 10 extras pagos. Itens enviados separadamente para preservar a textura.",5490,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1862255/thumb_559f13d6fc47c3c4-bd03-4369-8a1f-8be92962a6f4.jpeg",1,0,6],
  [8,"Monte seu açaí no copo","Monte seu copo","Escolha o tamanho, 1 creme e até 5 complementos grátis.",2590,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1587239/thumb_05da6f30IMG_2688.jpeg",1,0,7],
  [9,"Potes individuais","Pote de açaí","A partir de R$ 29,90. Escolha seu tamanho e complementos.",2990,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1834987/thumb_d75f19e5IMG_3039.png",0,0,8],
  [10,"Potes individuais","Pote de creme","A partir de R$ 28,90. Escolha seu tamanho e sabor.",2890,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1834914/thumb_d235dde0IMG_3049.png",0,0,9],
  [11,"Potes individuais","Pote de sorvete","A partir de R$ 23,00. Escolha seu tamanho e sabor.",2300,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1834914/thumb_d235dde0IMG_3049.png",0,0,10],
  [12,"Milk shake","Milk 330 ml","Milk shake cremoso.",1400,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1723792/thumb_306440ebIMG_6071.jpeg",0,0,11],
  [13,"Milk shake","Milk 440 ml","Milk shake cremoso.",1600,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1723899/thumb_c135d4cdIMG_6071.jpeg",0,0,12],
  [14,"Milk shake","Milk 550 ml","Milk shake cremoso.",1800,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1723900/thumb_7131f998IMG_6071.jpeg",0,0,13],
  [15,"Milk shake","Milk 770 ml","Milk shake cremoso.",2100,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1723902/thumb_694c4ebeIMG_6071.jpeg",0,0,14],
  [16,"Bebidas","Água mineral","Água mineral sem gás.",300,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1916004/thumb_b651a2d718974_1.jpg_agua_mineral.jpg",0,0,15],
  [17,"Bebidas","Água mineral com gás","Água mineral com gás.",400,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1916005/thumb_c319d4c0image-removebg-preview_1_cbdc38fa-89cd-44e0-a4dd-4338ba6123c7.png",0,0,16],
  [18,"Monte seu pote","Monte seu pote 500 g","Escolha seus 5 complementos favoritos grátis e deixe seu açaí do jeitinho que você gosta. Tudo preparado junto, em camadas, em uma única embalagem.",4290,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1834985/thumb_5d21a0ebIMG_2937.png",1,0,17],
  [19,"Monte seu pote","Monte seu pote 1 kg","Escolha seus 5 complementos favoritos grátis e deixe seu açaí do jeitinho que você gosta. Tudo preparado junto, em camadas, em uma única embalagem.",6890,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1834985/thumb_5d21a0ebIMG_2937.png",1,0,18],
  [20,"Copos trufados","Copo trufado 300 ml","Escolha 1 dos 8 sabores disponíveis. Sabores feitos com açaí trufado, calda e acompanhamentos conforme a receita.",3190,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1834914/thumb_d235dde0IMG_3049.png",1,0,19],
  [21,"Copos trufados","Copo trufado 400 ml","Escolha 1 dos 8 sabores disponíveis. Sabores feitos com açaí trufado, calda e acompanhamentos conforme a receita.",3490,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1834914/thumb_d235dde0IMG_3049.png",1,0,20],
  [22,"Açaí na garrafa","Açaí na garrafa 300 ml","Escolha um sabor com mousse ou uma versão trufada.",2000,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1723792/thumb_306440ebIMG_6071.jpeg",0,0,21],
  [23,"Açaí na garrafa","Açaí na garrafa 500 ml","Escolha um sabor com mousse ou uma versão trufada.",2400,null,"https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1723902/thumb_694c4ebeIMG_6071.jpeg",0,0,22]
];

const ACAILANDIA_TRUFFLED_CUPS=[
  ["Sensação","Trufado com calda de Nutella, acompanhado de leite em pó, leite condensado e morangos. Finalizado com Nutella e morangos."],
  ["Surpresinha de Uva","Trufado com calda de Ninho, acompanhado de leite em pó, leite condensado e uvas. Finalizado com Ninho e uvas."],
  ["Brownie Trufado","Trufado com calda de Nutella, acompanhado de leite em pó, leite condensado e brownie. Finalizado com brownie e morangos."],
  ["Cookies Oreo","Trufado com calda de Cookies, acompanhado de leite em pó, leite condensado e pedaços de Oreo. Finalizado com morangos e Oreo."],
  ["Ouro Branco","Trufado com calda de Ninho, acompanhado de leite em pó, leite condensado e Ouro Branco. Finalizado com Ninho e Ouro Branco."],
  ["Ninhotella","Trufado com calda de Nutella e Ninho, acompanhado de leite em pó, leite condensado e morangos. Finalizado com Ninho, Nutella e morangos."],
  ["Kit Kat Especial","Trufado com calda de Nutella, acompanhado de leite em pó, leite condensado e Kit Kat. Finalizado com Nutella e Kit Kat."],
  ["Ovomaltine Black","Trufado com calda de Nutella, acompanhado de leite em pó, leite condensado e Ovomaltine. Finalizado com Nutella, Ovomaltine e Choco Power Black."]
];
const TRUFFLED_CUP_SIZES=[{name:"300 ml",price_cents:0,max_quantity:1,group_id:"size"},{name:"400 ml",price_cents:300,max_quantity:1,group_id:"size"}];

const ACAILANDIA_COMPLEMENT_SEED=[
  [3,[{name:"300 ml",price_cents:0,max_quantity:1,group_id:"size"},{name:"400 ml",price_cents:500,max_quantity:1,group_id:"size"}]],
  [4,[{name:"300 ml",price_cents:0,max_quantity:1,group_id:"size"},{name:"400 ml",price_cents:500,max_quantity:1,group_id:"size"}]],
  [5,[{name:"300 ml",price_cents:0,max_quantity:1,group_id:"size"},{name:"400 ml",price_cents:500,max_quantity:1,group_id:"size"}]],
  [6,["Banana","Morango","Manga","Kiwi","Leite em pó","Leite condensado","Granola","Paçoca","Ovomaltine","Nutella","Creme de ninho"]],
  [7,["Banana","Morango","Manga","Kiwi","Leite em pó","Leite condensado","Granola","Paçoca","Ovomaltine","Nutella","Creme de ninho"]],
  [8,[{name:"300 ml",price_cents:0,max_quantity:1,group_id:"size"},{name:"500 ml",price_cents:300,max_quantity:1,group_id:"size"}]],
  [12,["Morango","Ninho","Ovomaltine","Nutella","Paçoca","Oreo","Maracujá"]],
  [13,["Morango","Ninho","Ovomaltine","Nutella","Paçoca","Oreo","Maracujá"]],
  [14,["Morango","Ninho","Ovomaltine","Nutella","Paçoca","Oreo","Maracujá"]],
  [15,["Morango","Ninho","Ovomaltine","Nutella","Paçoca","Oreo","Maracujá"]],
  [18,["Banana","Morango","Manga","Kiwi","Leite em pó","Leite condensado","Granola","Paçoca","Ovomaltine","Nutella","Creme de ninho"]],
  [19,["Banana","Morango","Manga","Kiwi","Leite em pó","Leite condensado","Granola","Paçoca","Ovomaltine","Nutella","Creme de ninho"]],
  [20,["Sensação — Nutella, leite em pó, leite condensado e morangos","Surpresinha de Uva — Ninho, leite em pó, leite condensado e uvas","Brownie Trufado — Nutella, leite em pó, leite condensado e brownie","Cookies Oreo — calda de cookies, leite em pó, leite condensado e Oreo","Ouro Branco — Ninho, leite em pó, leite condensado e Ouro Branco","Ninhotella — Nutella e Ninho, leite em pó, leite condensado e morangos","Kit Kat Especial — Nutella, leite em pó, leite condensado e Kit Kat","Ovomaltine Black — Nutella, leite em pó, leite condensado, Ovomaltine e Choco Power Black"]],
  [21,["Sensação — Nutella, leite em pó, leite condensado e morangos","Surpresinha de Uva — Ninho, leite em pó, leite condensado e uvas","Brownie Trufado — Nutella, leite em pó, leite condensado e brownie","Cookies Oreo — calda de cookies, leite em pó, leite condensado e Oreo","Ouro Branco — Ninho, leite em pó, leite condensado e Ouro Branco","Ninhotella — Nutella e Ninho, leite em pó, leite condensado e morangos","Kit Kat Especial — Nutella, leite em pó, leite condensado e Kit Kat","Ovomaltine Black — Nutella, leite em pó, leite condensado, Ovomaltine e Choco Power Black"]],
  [22,["Mousse de Maracujá","Mousse de Maracujá com Calda de Nutella","Mousse de Ninho","Mousse de Ninho com Calda de Nutella","Mousse de Morango","Mousse de Morango com Calda de Nutella","Mousse de Amendoim","Mousse de Amendoim com Calda de Nutella","Leite Condensado com Farinha Láctea","Leite Condensado com Paçoca","Calda de Nutella com Paçoca","Calda de Nutella com Leite em Pó","Calda de Nutella com Ovomaltine","Calda de Nutella com Morango em Calda","Calda de Ninho com Leite em Pó","Calda de Ninho com Ovomaltine","Calda de Ninho com Morango em Calda"]],
  [23,["Mousse de Maracujá","Mousse de Maracujá com Calda de Nutella","Mousse de Ninho","Mousse de Ninho com Calda de Nutella","Mousse de Morango","Mousse de Morango com Calda de Nutella","Mousse de Amendoim","Mousse de Amendoim com Calda de Nutella","Leite Condensado com Farinha Láctea","Leite Condensado com Paçoca","Calda de Nutella com Paçoca","Calda de Nutella com Leite em Pó","Calda de Nutella com Ovomaltine","Calda de Nutella com Morango em Calda","Calda de Ninho com Leite em Pó","Calda de Ninho com Ovomaltine","Calda de Ninho com Morango em Calda"]]
];

const DEFAULT_DELIVERY_FEES=[];
const ORDER_STATUSES = new Set(["novo","confirmado","preparando","pronto","saiu_entrega","concluido","cancelado"]);
const PAYMENT_METHODS = new Set(["dinheiro","pix","credito","debito"]);
const DELETE_ORDER_PASSWORD_HASH = "d156b90b66685b7fec57f8fd45e466052364e3a3fce31d2aa724f4eceaef71b4";

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers } });
}

// O cardápio público é a rota mais acessada. Um cache curto reduz leituras no
// D1 e é invalidado sempre que o proprietário altera cardápio ou configurações.
const CATALOG_CACHE_KEY = "https://prime-acai-internal-cache.local/catalog-v1";
const CATALOG_CACHE_SECONDS = 60;
async function clearCatalogCache() {
  try { if (typeof caches !== "undefined" && caches.default) await caches.default.delete(CATALOG_CACHE_KEY); } catch {}
}

function text(content, type, cache = "public, max-age=300") {
  return new Response(content, { headers: { "content-type": `${type}; charset=utf-8`, "cache-control": cache } });
}

function media(name) {
  const base64 = APP_MEDIA[name];
  if (!base64) return new Response("Imagem não encontrada", { status: 404 });
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  const extension = name.toLowerCase().split(".").pop();
  const contentType = extension === "zip" ? "application/zip" : extension === "svg" ? "image/svg+xml" : extension === "png" ? "image/png" : extension === "jpg" || extension === "jpeg" ? "image/jpeg" : "image/webp";
  const headers = { "content-type": contentType, "cache-control": "public, max-age=31536000, immutable" };
  if (extension === "zip") headers["content-disposition"] = `attachment; filename="${name}"`;
  return new Response(bytes, { headers });
}

function brandPlaceholder() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#ef62bb"/><stop offset=".55" stop-color="#8c38b8"/><stop offset="1" stop-color="#471365"/></linearGradient></defs><rect width="160" height="160" rx="36" fill="url(#g)"/><path d="M43 94c9 25 65 25 74 0l-8-42H51z" fill="#2d1044"/><path d="M53 67c11-26 43-26 54 0" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="80" cy="40" r="8" fill="#fff"/><path d="M80 18v12M62 25l8 9M98 25l-8 9" stroke="#fff" stroke-width="6" stroke-linecap="round"/></svg>`;
  return new Response(svg,{headers:{"content-type":"image/svg+xml; charset=utf-8","cache-control":"public, max-age=3600"}});
}

function clean(value, max = 300) {
  return String(value ?? "").trim().slice(0, max);
}

function int(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? Math.round(n) : fallback;
}

function bool(value) {
  return value === true || value === 1 || value === "1" || value === "true" || value === "on";
}

function auditStatement(db, actionType, entityType, entityId, summary, details = {}) {
  const serialized=JSON.stringify(details || {});
  return db.prepare(`INSERT INTO audit_log (action_type,entity_type,entity_id,summary,details_json) VALUES (?,?,?,?,?)`)
    .bind(clean(actionType,40),clean(entityType,40),clean(entityId,100),clean(summary,300),serialized.length<=4000?serialized:JSON.stringify({ truncated:true }));
}

async function listAuditLog(env) {
  const rows=(await env.DB.prepare(`SELECT * FROM audit_log ORDER BY datetime(created_at) DESC,id DESC LIMIT 500`).all()).results;
  return rows.map(row=>({ ...row, details:parseJson(row.details_json,{}) }));
}

function paymentMethod(value) {
  const normalized = clean(value, 30).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (normalized.includes("credito")) return "credito";
  if (normalized.includes("debito")) return "debito";
  if (normalized.includes("cartao")) return "credito";
  if (normalized.includes("pix")) return "pix";
  if (normalized.includes("folha")) return "folha";
  return "dinheiro";
}

function paymentLabel(value) {
  if (clean(value,30).toLowerCase() === "misto") return "Pagamento dividido";
  return ({ dinheiro:"Dinheiro", pix:"Pix", credito:"Cartão de crédito", debito:"Cartão de débito" })[paymentMethod(value)];
}

function statusLabelForAudit(value) {
  return ({ novo:"novo",confirmado:"confirmado",preparando:"em preparação",pronto:"pronto",saiu_entrega:"saiu para entrega",concluido:"concluído",cancelado:"cancelado" })[value] || clean(value,30);
}

function googleMapsUrl(value) {
  const url = clean(value, 500);
  return /^https:\/\/(maps\.app\.goo\.gl|goo\.gl\/maps|maps\.google\.[a-z.]+|www\.google\.[a-z.]+\/maps)(\/|\?|$)/i.test(url) ? url : "";
}

function normalizeNeighborhood(value) {
  return clean(value, 100).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, " ");
}

function deliveryRules(value) {
  let raw = value;
  if (typeof raw === "string") { try { raw = JSON.parse(raw); } catch { raw = []; } }
  if (!Array.isArray(raw)) return [];
  const seen = new Set();
  return raw.slice(0, 500).map(rule => { const stored=clean(rule?.neighborhood,100),parts=stored.split("|"); return { city: clean(rule?.city,60) === "Juazeiro" || parts[0] === "Juazeiro" ? "Juazeiro" : "Petrolina", neighborhood: parts.length > 1 ? clean(parts.slice(1).join("|"),100) : stored, fee_cents: Math.max(0, int(rule?.fee_cents)) }; })
    .filter(rule => { const key=`${rule.city}:${normalizeNeighborhood(rule.neighborhood)}`; return rule.neighborhood && !seen.has(key) && (seen.add(key) || true); });
}

function deliveryFeeFor(settings, city, neighborhood) {
  const rule = deliveryRules(settings.delivery_neighborhood_fees_json).find(item => item.city === city && normalizeNeighborhood(item.neighborhood) === normalizeNeighborhood(neighborhood));
  const base = rule ? rule.fee_cents : 0;
  return base && bool(settings.delivery_surcharge_enabled) ? Math.round(base * (1 + Math.max(0, Math.min(100, int(settings.delivery_surcharge_percent))) / 100)) : base;
}

function hostedImageUrl(value) {
  return clean(value, 500);
}

async function proxyImage(requestUrl) {
  const source = requestUrl.searchParams.get("src") || "";
  if (!/^https:\/\/api\.japedido\.com\.br\/(imgs_produtos|imagens_produtos|delivery\/logos)\//i.test(source)) return new Response("Imagem não permitida", { status: 400 });
  try {
    // Alguns ambientes de publicação não expõem o Cache API. A imagem deve
    // continuar funcionando mesmo sem cache, em vez de derrubar a rota.
    const cache = typeof caches === "undefined" ? null : caches.default;
    const cacheKey = new Request(requestUrl.toString());
    const cached = cache ? await cache.match(cacheKey) : null;
    if (cached) return cached;
    const upstream = await fetch(source, { cf: { cacheEverything: true, cacheTtl: 31536000 } });
    if (!upstream.ok) return brandPlaceholder();
    const type = upstream.headers.get("content-type") || "image/jpeg";
    if (!type.startsWith("image/")) return brandPlaceholder();
    const response = new Response(upstream.body, { headers: { "content-type": type, "cache-control": "public, max-age=31536000, immutable", "x-content-type-options": "nosniff" } });
    if (cache) await cache.put(cacheKey, response.clone());
    return response;
  } catch { return brandPlaceholder(); }
}

// Inicializar apenas uma vez por instância do Worker. Repetir o seed em cada
// chamada serializa operações de caixa e regrava o catálogo desnecessariamente.
let seedPromise;
async function seed(db) {
  if (!seedPromise) {
    seedPromise = initializeSeed(db).catch(error => {
      seedPromise = undefined;
      throw error;
    });
  }
  return seedPromise;
}

async function initializeSeed(db) {
  // Bancos já migrados não devem regravar catálogo e esquema a cada instância.
  // A inicialização completa continua disponível para bancos novos.
  let installed=null;
  try{installed=await db.prepare(`SELECT name FROM acai_complement_migrations WHERE name='individual-pot-photos-2026-11-v3'`).first()}catch(error){if(!/no such table/i.test(String(error.message)))throw error}
  if(installed){operationalColumnsReady=true;primeOperationsSchemaReady=true;return}
  await ensureOperationalColumns(db);
  await ensurePrimeOperationsSchema(db);
  await db.prepare(`CREATE TABLE IF NOT EXISTS deleted_products (product_id INTEGER PRIMARY KEY,category TEXT NOT NULL,name TEXT NOT NULL,deleted_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`).run();
  await db.prepare(`INSERT OR IGNORE INTO settings (id) VALUES (1)`).run();
  const settings=await db.prepare(`SELECT delivery_neighborhood_fees_json FROM settings WHERE id=1`).first();
  if (!deliveryRules(settings?.delivery_neighborhood_fees_json).length) await db.prepare(`UPDATE settings SET delivery_neighborhood_fees_json=?,updated_at=CURRENT_TIMESTAMP WHERE id=1`).bind(JSON.stringify(DEFAULT_DELIVERY_FEES)).run();
  const deletedIds=new Set(((await db.prepare(`SELECT product_id FROM deleted_products`).all()).results||[]).map(row=>Number(row.product_id)));
  const statements = ACAILANDIA_PRODUCT_SEED.filter(p=>!deletedIds.has(Number(p[0]))).map(p => db.prepare(`INSERT OR IGNORE INTO products
    (id,category,name,description,price_cents,old_price_cents,image_url,is_featured,is_promo,is_available,sort_order)
    VALUES (?,?,?,?,?,?,?,?,?,1,?)`).bind(...p));
  await db.batch(statements);
  await db.batch(ACAILANDIA_PRODUCT_SEED.map(p => db.prepare(`UPDATE products SET image_url=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(p[6],p[0])));
  const truffledCupImage="https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1834914/thumb_d235dde0IMG_3049.png";
  await db.batch(ACAILANDIA_TRUFFLED_CUPS.map(([name,description],index)=>db.prepare(`INSERT INTO products (category,name,description,price_cents,old_price_cents,image_url,is_featured,is_promo,is_available,sort_order,complements_json,enable_acai_complements,enable_acai_extras,enable_flavors,flavors_json,selected_complement_ids_json) SELECT 'Copos trufados',?,?,3190,NULL,?,0,0,1,?, ?,0,0,0,'[]','[]' WHERE NOT EXISTS (SELECT 1 FROM products WHERE category='Copos trufados' AND name=?) AND NOT EXISTS (SELECT 1 FROM deleted_products WHERE category='Copos trufados' AND name=?)`).bind(name,description,truffledCupImage,24+index,JSON.stringify(TRUFFLED_CUP_SIZES),name,name)));
  await db.batch(ACAILANDIA_TRUFFLED_CUPS.map(([name,description])=>db.prepare(`UPDATE products SET description=?,price_cents=3190,complements_json=?,enable_acai_complements=0,enable_acai_extras=0,enable_flavors=0,flavors_json='[]',updated_at=CURRENT_TIMESTAMP WHERE category='Copos trufados' AND name=?`).bind(description,JSON.stringify(TRUFFLED_CUP_SIZES),name)));
  await db.prepare(`UPDATE products SET is_available=0,enable_flavors=0,flavors_json='[]',updated_at=CURRENT_TIMESTAMP WHERE id IN (20,21)`).run();
  await db.prepare(`UPDATE products SET image_gallery_json=? WHERE id=8 AND image_gallery_json='[]'`).bind(JSON.stringify([
    "https://storage.googleapis.com/prod-cardapio-web/uploads/item/image/1587239/thumb_05da6f30IMG_2688.jpeg",
    "https://storage.googleapis.com/prod-cardapio-web/uploads/item_image/image/64601/thumb_710ddf8270f25d9d-dc3b-46db-922d-f796c2575165.jpeg"
  ])).run();
  await db.batch(ACAILANDIA_COMPLEMENT_SEED.map(([id,names]) => db.prepare(`UPDATE products SET complements_json=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(JSON.stringify(names.map(option=>typeof option==="string"?{name:option,price_cents:0,max_quantity:1}:option)),id)));
  await db.batch([[20,ACAILANDIA_RV_FLAVORS.slice(0,8)],[21,ACAILANDIA_RV_FLAVORS.slice(0,8)],[22,ACAILANDIA_RV_FLAVORS.slice(8)],[23,ACAILANDIA_RV_FLAVORS.slice(8)]].map(([id,flavors])=>db.prepare(`UPDATE products SET enable_flavors=1,flavors_json=? WHERE id=? AND flavors_json='[]' AND enable_flavors=0`).bind(JSON.stringify(flavors),id)));
}

async function hmac(value, secret) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const bytes = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value));
  return [...new Uint8Array(bytes)].map(b => b.toString(16).padStart(2, "0")).join("");
}

async function sha256(value) {
  const bytes=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(String(value||"")));
  return [...new Uint8Array(bytes)].map(byte=>byte.toString(16).padStart(2,"0")).join("");
}

function cookieMap(request) {
  return Object.fromEntries((request.headers.get("cookie") || "").split(";").map(v => v.trim()).filter(Boolean).map(v => { const i=v.indexOf("="); return [v.slice(0,i), decodeURIComponent(v.slice(i+1))]; }));
}

async function isAdmin(request, env) {
  if (!env.SESSION_SECRET) return false;
  const token = cookieMap(request).loja_admin;
  if (!token) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  const expected = await hmac(expires, env.SESSION_SECRET);
  return signature === expected;
}

async function readJson(request) {
  try { return await request.json(); } catch { return null; }
}

async function scaleAuthorized(request, env) {
  const url=new URL(request.url),key=clean(request.headers.get("x-scale-key")||url.searchParams.get("token"),160);
  if(!key)return false;
  if(env.SCALE_BRIDGE_KEY&&key===env.SCALE_BRIDGE_KEY)return true;
  const row=await env.DB.prepare(`SELECT scale_agent_token_hash FROM settings WHERE id=1`).first();
  return Boolean(row?.scale_agent_token_hash&&await sha256(key)===row.scale_agent_token_hash);
}

function parseJson(value, fallback = []) {
  try { const parsed = JSON.parse(value || ""); return Array.isArray(parsed) ? parsed : fallback; } catch { return fallback; }
}

function cleanComplements(value) {
  const source = Array.isArray(value) ? value : parseJson(value, []);
  return source.slice(0, 40).map(item => ({
    name: clean(item?.name, 80),
    price_cents: Math.max(0, int(item?.price_cents)),
    max_quantity: Math.max(1, Math.min(20, int(item?.max_quantity, 1))),
    ...(clean(item?.group_id,20)?{group_id:clean(item?.group_id,20)}:{})
  })).filter(item => item.name);
}

const ACAI_COMPLEMENT_GROUPS = new Set(["base","cream","topping","rv_topping","fruit","extra","flavor"]);
let primeOperationsSchemaReady = false;
let operationalColumnsReady = false;
let cashierAccessSchemaReady = false;
async function ensureCashierAccessTable(db){if(cashierAccessSchemaReady)return;await db.prepare(`CREATE TABLE IF NOT EXISTS cashier_access (id INTEGER PRIMARY KEY CHECK(id=1),pin_hash TEXT NOT NULL DEFAULT '',updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`).run();await db.prepare(`INSERT OR IGNORE INTO cashier_access (id) VALUES (1)`).run();cashierAccessSchemaReady=true}
const ACAILANDIA_RV_FLAVORS=["Sensação","Surpresinha de Uva","Brownie Trufado","Cookies Oreo","Ouro Branco","Ninhotella","Kit Kat Especial","Ovomaltine Black","Mousse de Maracujá","Mousse de Maracujá com Calda de Nutella","Mousse de Ninho","Mousse de Ninho com Calda de Nutella","Mousse de Morango","Mousse de Morango com Calda de Nutella","Mousse de Amendoim","Mousse de Amendoim com Calda de Nutella","Leite Condensado com Farinha Láctea","Leite Condensado com Paçoca","Calda de Nutella com Paçoca","Calda de Nutella com Leite em Pó","Calda de Nutella com Ovomaltine","Calda de Nutella com Morango em Calda","Calda de Ninho com Leite em Pó","Calda de Ninho com Ovomaltine","Calda de Ninho com Morango em Calda"];
const ACAILANDIA_RV_FREE_COMPLEMENTS=["Morango","Kiwi","Banana","Uva","Manga","Uva passas","Cereja","Morango em calda","Abacaxi ao vinho","Granola","Leite em pó","Paçoca","Amendoim granulado","Farofa de amendoim","Farinha LACTA","Disquete","Granulado","Gotas de chocolate","Leite condensado","Pasta de amendoim","Chocolate branco","Calda de Ninho","Calda quente","Ovomaltine","Nutela","Jujuba","Choco Power","Choco Power Mini","Mel","Xarope","Cobertura de morango","Cobertura de chocolate","Calda de Oreo","Brownie"];
const ACAILANDIA_RV_CREAMS=["Açaí","Açaí com creme de Ninho","Açaí com creme de Maracujá","Açaí com creme de Morango","Açaí com creme de Nutella","Açaí com creme de Oreo","Açaí com creme de Amendoim","Açaí com creme de Cupuaçu"];
const ACAILANDIA_RV_ALL_CREAMS=[...ACAILANDIA_RV_CREAMS,"Creme de Ninho","Creme de Nutela","Creme de Oreo","Creme de Maracuja","Creme de Amendoin","Creme de Cupuaçu"];
const ACAILANDIA_RV_PAID_COMPLEMENTS=[["Morango",400],["Kiwi",350],["Banana",250],["Uva",300],["Manga",250],["Uva passas",300],["Cereja",350],["Morango em calda",400],["Abacaxi ao vinho",400],["Granola",300],["Paçoca",300],["Farofa de amendoim",300],["Farinha láctea",250],["Disquete",400],["Gotas de chocolate",400],["Leite condensado",250],["Pasta de amendoim",400],["Chocolate branco",400],["Calda quente",400],["Choco Ball Mini",300],["Ovomaltine",300],["Choco Ball Black",300],["Fini Bananinha",400],["Jujuba",300],["Calda de Nutela",450],["Calda de Ninho",400],["Pasta de Ovomaltine",450],["Calda de Oreo",400],["Brownie",400]];
const ACAILANDIA_RV_MILKSHAKE_FLAVORS=["Abacaxi","Abacaxi ao vinho","Ameixa","Amendoim","Beijinho","Brigadeiro","Cupuaçu","Chocomenta","Chocolate branco","Dois chocolates","Frutas vermelhas","Farinha láctea","Ganache","Ganache com Ovomaltine","Ganache com Leite Ninho","Ganache com Oreo","Ganache com Farinha Láctea","Ganache com Paçoca","Leite Ninho","Leite condensado","Maracujá","Morango","Oreo","Ouro Branco","Nutella","Nutella com Ovomaltine","Nutella com Leite Ninho","Nutella com Oreo","Nutella com Farinha Láctea","Nutella com Paçoca","Ovomaltine","Prestígio","Paçoca","Sonho de Valsa","Flocos","Diamante Negro","Bis","Kit Kat","Açaí com Farinha Láctea","Açaí com Morango","Açaí com Paçoca","Açaí com Nutella","Morango com Nutella","Morango com Ninho"];
const ACAILANDIA_RV_ICECREAM_FLAVORS=["Brigadeiro","Flocos","Chocomenta","Passas","Toffe","Salada de frutas","Nata goiaba","Sonho de Valsa","Chocolate belga","Unicórnio"];
function cleanFlavors(value) { const source=Array.isArray(value)?value:parseJson(value,[]),seen=new Set(),result=[]; for(const raw of source){const name=clean(raw,80),key=name.toLocaleLowerCase("pt-BR");if(name&&!seen.has(key)){seen.add(key);result.push(name)}if(result.length>=100)break}return result; }
async function ensurePrimeOperationsSchema(db) {
  if(primeOperationsSchemaReady)return;
  const columns=(await db.prepare(`PRAGMA table_info(products)`).all()).results||[];
  const add=async(name,definition)=>{if(!columns.some(column=>column.name===name))await db.prepare(`ALTER TABLE products ADD COLUMN ${definition}`).run();};
  await add("enable_acai_complements","enable_acai_complements INTEGER NOT NULL DEFAULT 0"); await add("enable_acai_extras","enable_acai_extras INTEGER NOT NULL DEFAULT 0"); await add("enable_flavors","enable_flavors INTEGER NOT NULL DEFAULT 0"); await add("flavors_json","flavors_json TEXT NOT NULL DEFAULT '[]'"); await add("selected_complement_ids_json","selected_complement_ids_json TEXT NOT NULL DEFAULT '[]'"); await add("image_gallery_json","image_gallery_json TEXT NOT NULL DEFAULT '[]'");
  await db.batch([db.prepare(`CREATE TABLE IF NOT EXISTS acai_complements (id INTEGER PRIMARY KEY AUTOINCREMENT,group_id TEXT NOT NULL,name TEXT NOT NULL,price_cents INTEGER NOT NULL DEFAULT 0,sort_order INTEGER NOT NULL DEFAULT 0,is_active INTEGER NOT NULL DEFAULT 1,updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`),db.prepare(`CREATE TABLE IF NOT EXISTS fiscal_config (id INTEGER PRIMARY KEY CHECK(id=1),provider TEXT NOT NULL DEFAULT 'focus',environment TEXT NOT NULL DEFAULT 'homologation',enabled INTEGER NOT NULL DEFAULT 0,token_homologation TEXT NOT NULL DEFAULT '',token_production TEXT NOT NULL DEFAULT '',cnpj TEXT NOT NULL DEFAULT '',legal_name TEXT NOT NULL DEFAULT '',trade_name TEXT NOT NULL DEFAULT 'Açailandia PE',state_registration TEXT NOT NULL DEFAULT '',tax_regime TEXT NOT NULL DEFAULT '1',series TEXT NOT NULL DEFAULT '1',csc_id TEXT NOT NULL DEFAULT '',csc_token TEXT NOT NULL DEFAULT '',municipality_code TEXT NOT NULL DEFAULT '',default_cfop TEXT NOT NULL DEFAULT '5102',default_csosn TEXT NOT NULL DEFAULT '102',default_pis_cst TEXT NOT NULL DEFAULT '49',default_cofins_cst TEXT NOT NULL DEFAULT '49',updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`),db.prepare(`INSERT OR IGNORE INTO fiscal_config (id) VALUES (1)`),db.prepare(`CREATE TABLE IF NOT EXISTS product_fiscal (product_id INTEGER PRIMARY KEY,ncm TEXT NOT NULL DEFAULT '',cest TEXT NOT NULL DEFAULT '',cfop TEXT NOT NULL DEFAULT '',csosn TEXT NOT NULL DEFAULT '',pis_cst TEXT NOT NULL DEFAULT '',cofins_cst TEXT NOT NULL DEFAULT '',unit TEXT NOT NULL DEFAULT 'UN',origin TEXT NOT NULL DEFAULT '0',updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`) ]);
  const complements=(await db.prepare(`SELECT COUNT(*) AS total FROM acai_complements`).first())?.total||0;
  if(!complements){await db.batch(ACAILANDIA_RV_FLAVORS.map((name,index)=>db.prepare(`INSERT INTO acai_complements (group_id,name,price_cents,sort_order,is_active) VALUES ('flavor',?,0,?,1)`).bind(name,index)))}
  await db.prepare(`CREATE TABLE IF NOT EXISTS acai_complement_migrations (name TEXT PRIMARY KEY,applied_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`).run();
  const rvMigration=await db.prepare(`SELECT name FROM acai_complement_migrations WHERE name='rv-catalog-2026-10'`).first();
  if(!rvMigration){
    await db.batch(ACAILANDIA_RV_FREE_COMPLEMENTS.map((name,index)=>db.prepare(`INSERT INTO acai_complements (group_id,name,price_cents,sort_order,is_active) SELECT 'topping',?,0,?,1 WHERE NOT EXISTS (SELECT 1 FROM acai_complements WHERE group_id='topping' AND name=?)`).bind(name,100+index,name)));
    const catalogRows=(await db.prepare(`SELECT id,name,group_id FROM acai_complements WHERE is_active=1`).all()).results||[],catalogByName=new Map(catalogRows.map(row=>[String(row.name).toLocaleLowerCase("pt-BR"),row]));
    const products=(await db.prepare(`SELECT id,complements_json,flavors_json,enable_flavors,selected_complement_ids_json FROM products WHERE id IN (18,19,20,21,22,23)`).all()).results||[];
    const updates=[];
    for(const product of products){if(parseJson(product.selected_complement_ids_json,[]).length)continue;const names=int(product.id)===18||int(product.id)===19?cleanComplements(product.complements_json).map(option=>option.name):bool(product.enable_flavors)?cleanFlavors(product.flavors_json):[];const selectedIds=names.map(name=>catalogByName.get(name.toLocaleLowerCase("pt-BR"))?.id).filter(Boolean);if(selectedIds.length)updates.push(db.prepare(`UPDATE products SET selected_complement_ids_json=?,enable_acai_complements=CASE WHEN id IN (18,19) THEN 1 ELSE enable_acai_complements END,updated_at=CURRENT_TIMESTAMP WHERE id=? AND selected_complement_ids_json='[]'`).bind(JSON.stringify(selectedIds),product.id))}
    updates.push(db.prepare(`INSERT OR IGNORE INTO acai_complement_migrations (name) VALUES ('rv-catalog-2026-10')`));
    await db.batch(updates);
  }
  const parityMigration=await db.prepare(`SELECT name FROM acai_complement_migrations WHERE name='rv-product-parity-2026-10-v2'`).first();
  if(!parityMigration){
    const groups=[
      ["cream",ACAILANDIA_RV_CREAMS.map(name=>[name,0])],
      ["rv_topping",ACAILANDIA_RV_FREE_COMPLEMENTS.map(name=>[name,0])],
      ["extra",ACAILANDIA_RV_PAID_COMPLEMENTS],
      ["flavor",[...ACAILANDIA_RV_MILKSHAKE_FLAVORS,...ACAILANDIA_RV_ICECREAM_FLAVORS].map(name=>[name,0])]
    ];
    let sort=300;
    for(const [group,rows] of groups)for(const [name,price] of rows){await db.prepare(`INSERT INTO acai_complements (group_id,name,price_cents,sort_order,is_active) SELECT ?,?,?,?,1 WHERE NOT EXISTS (SELECT 1 FROM acai_complements WHERE group_id=? AND name=?)`).bind(group,name,price,sort++,group,name).run();await db.prepare(`UPDATE acai_complements SET price_cents=?,is_active=1,updated_at=CURRENT_TIMESTAMP WHERE group_id=? AND name=?`).bind(price,group,name).run()}
    const catalog=(await db.prepare(`SELECT id,name,group_id FROM acai_complements WHERE is_active=1`).all()).results||[];
    const selectGroups={6:["cream","rv_topping","extra"],7:["cream","rv_topping","extra"],8:["cream","rv_topping"],9:["cream"],10:["cream","extra"],11:["flavor","extra"],12:["flavor"],13:["flavor"],14:["flavor"],15:["flavor"],18:["extra"],19:["extra"]};
    const changes=[];
    for(const [id,groupsForProduct] of Object.entries(selectGroups)){
      const selected=catalog.filter(row=>groupsForProduct.includes(row.group_id)&&!(Number(id)===11&&row.group_id==="flavor"&&!ACAILANDIA_RV_ICECREAM_FLAVORS.includes(row.name))&&!(Number(id)>=12&&Number(id)<=15&&!ACAILANDIA_RV_MILKSHAKE_FLAVORS.includes(row.name))).map(row=>Number(row.id));
      if(Number(id)===18||Number(id)===19){const existing=(await db.prepare(`SELECT selected_complement_ids_json FROM products WHERE id=?`).bind(Number(id)).first())?.selected_complement_ids_json;selected.unshift(...parseJson(existing,[]).map(Number).filter(value=>catalog.some(row=>Number(row.id)===value)));}
      changes.push(db.prepare(`UPDATE products SET selected_complement_ids_json=?,enable_acai_complements=CASE WHEN id BETWEEN 1 AND 15 OR id IN (18,19) THEN 1 ELSE enable_acai_complements END,enable_acai_extras=CASE WHEN id IN (6,7,10,11,18,19) THEN 1 ELSE enable_acai_extras END,enable_flavors=CASE WHEN id BETWEEN 12 AND 15 THEN 0 ELSE enable_flavors END,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(JSON.stringify([...new Set(selected)]),Number(id)));
    }
    changes.push(db.prepare(`UPDATE products SET name='Copo 1',description='Açaí, leite condensado, leite em pó, granola e banana. Escolha o tamanho.',enable_acai_complements=1,complements_json=?,updated_at=CURRENT_TIMESTAMP WHERE id=1`).bind(JSON.stringify([{name:"300 ml",price_cents:0,max_quantity:1,group_id:"size"},{name:"400 ml",price_cents:500,max_quantity:1,group_id:"size"}])));
    changes.push(db.prepare(`UPDATE products SET description=CASE WHEN id IN (6,7) THEN 'Escolha 1 creme, até 3 complementos grátis e até 10 extras pagos. Itens enviados separadamente para preservar a textura.' ELSE 'Escolha o tamanho, 1 creme e até 5 complementos grátis.' END,updated_at=CURRENT_TIMESTAMP WHERE id IN (6,7,8)`));
    changes.push(db.prepare(`UPDATE products SET is_available=0,updated_at=CURRENT_TIMESTAMP WHERE id=2`));
    changes.push(db.prepare(`INSERT OR IGNORE INTO acai_complement_migrations (name) VALUES ('rv-product-parity-2026-10-v2')`));
    await db.batch(changes);
  }
  const parityRepair=await db.prepare(`SELECT name FROM acai_complement_migrations WHERE name='rv-product-parity-2026-10-v3'`).first();
  if(!parityRepair){
    const catalog=(await db.prepare(`SELECT id,name,group_id FROM acai_complements WHERE is_active=1`).all()).results||[];
    const selectGroups={6:["cream","rv_topping","extra"],7:["cream","rv_topping","extra"],8:["cream","rv_topping"],9:["cream"],10:["cream","extra"],11:["flavor","extra"],12:["flavor"],13:["flavor"],14:["flavor"],15:["flavor"]};
    const repair=[];
    for(const [id,groupsForProduct] of Object.entries(selectGroups)){
      const selected=catalog.filter(row=>groupsForProduct.includes(row.group_id)&&!(Number(id)===11&&row.group_id==="flavor"&&!ACAILANDIA_RV_ICECREAM_FLAVORS.includes(row.name))&&!(Number(id)>=12&&Number(id)<=15&&!ACAILANDIA_RV_MILKSHAKE_FLAVORS.includes(row.name))).map(row=>Number(row.id));
      repair.push(db.prepare(`UPDATE products SET selected_complement_ids_json=?,enable_acai_complements=1,enable_acai_extras=CASE WHEN id IN (6,7,10,11) THEN 1 ELSE enable_acai_extras END,enable_flavors=0,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(JSON.stringify(selected),Number(id)));
    }
    repair.push(db.prepare(`UPDATE products SET enable_acai_complements=1,complements_json=?,updated_at=CURRENT_TIMESTAMP WHERE id=1`).bind(JSON.stringify([{name:"300 ml",price_cents:0,max_quantity:1,group_id:"size"},{name:"400 ml",price_cents:500,max_quantity:1,group_id:"size"}])));
    repair.push(db.prepare(`UPDATE products SET enable_acai_complements=1,complements_json=?,updated_at=CURRENT_TIMESTAMP WHERE id IN (3,4,5)`).bind(JSON.stringify([{name:"300 ml",price_cents:0,max_quantity:1,group_id:"size"},{name:"400 ml",price_cents:500,max_quantity:1,group_id:"size"}])));
    repair.push(db.prepare(`UPDATE products SET is_available=0,updated_at=CURRENT_TIMESTAMP WHERE id=2`));
    repair.push(db.prepare(`INSERT OR IGNORE INTO acai_complement_migrations (name) VALUES ('rv-product-parity-2026-10-v3')`));
    await db.batch(repair);
  }
  const creamChoiceMigration=await db.prepare(`SELECT name FROM acai_complement_migrations WHERE name='acai-com-creme-only-2026-10-v1'`).first();
  if(!creamChoiceMigration){
    await db.prepare(`UPDATE acai_complements SET is_active=0,updated_at=CURRENT_TIMESTAMP WHERE group_id='cream' AND name LIKE 'Creme de %'`).run();
    for(const [index,name] of ACAILANDIA_RV_CREAMS.entries()){
      await db.prepare(`INSERT INTO acai_complements (group_id,name,price_cents,sort_order,is_active) SELECT 'cream',?,0,?,1 WHERE NOT EXISTS (SELECT 1 FROM acai_complements WHERE group_id='cream' AND name=?)`).bind(name,300+index,name).run();
      await db.prepare(`UPDATE acai_complements SET is_active=1,updated_at=CURRENT_TIMESTAMP WHERE group_id='cream' AND name=?`).bind(name).run();
    }
    const inactiveCreams=(await db.prepare(`SELECT id FROM acai_complements WHERE group_id='cream' AND is_active=0`).all()).results||[];
    const inactiveCreamIds=new Set(inactiveCreams.map(row=>Number(row.id)));
    const selectedProducts=(await db.prepare(`SELECT id,selected_complement_ids_json FROM products WHERE selected_complement_ids_json<>'[]'`).all()).results||[];
    const cleanup=[];
    for(const product of selectedProducts){
      const current=parseJson(product.selected_complement_ids_json,[]).map(Number);
      const next=current.filter(id=>!inactiveCreamIds.has(id));
      if(next.length!==current.length)cleanup.push(db.prepare(`UPDATE products SET selected_complement_ids_json=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(JSON.stringify(next),product.id));
    }
    cleanup.push(db.prepare(`INSERT OR IGNORE INTO acai_complement_migrations (name) VALUES ('acai-com-creme-only-2026-10-v1')`));
    await db.batch(cleanup);
  }
  const rvDetailParity=await db.prepare(`SELECT name FROM acai_complement_migrations WHERE name='rv-menu-detail-parity-2026-10-v4'`).first();
  if(!rvDetailParity){
    await db.prepare(`UPDATE acai_complements SET is_active=0,updated_at=CURRENT_TIMESTAMP WHERE group_id='rv_topping'`).run();
    const rvToppingIds=[];
    for(const [index,name] of ACAILANDIA_RV_FREE_COMPLEMENTS.entries()){
      let row=await db.prepare(`SELECT id FROM acai_complements WHERE group_id='rv_topping' AND name=? ORDER BY id LIMIT 1`).bind(name).first();
      if(!row){await db.prepare(`INSERT INTO acai_complements (group_id,name,price_cents,sort_order,is_active) VALUES ('rv_topping',?,0,?,1)`).bind(name,2000+index*10).run();row=await db.prepare(`SELECT id FROM acai_complements WHERE group_id='rv_topping' AND name=? ORDER BY id LIMIT 1`).bind(name).first();}
      await db.prepare(`UPDATE acai_complements SET price_cents=0,sort_order=?,is_active=1,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(2000+index*10,row.id).run();
      await db.prepare(`UPDATE acai_complements SET is_active=0,updated_at=CURRENT_TIMESTAMP WHERE group_id='rv_topping' AND name=? AND id<>?`).bind(name,row.id).run();
      rvToppingIds.push(Number(row.id));
    }
    const allCreamIds={};
    await db.prepare(`UPDATE acai_complements SET is_active=0,updated_at=CURRENT_TIMESTAMP WHERE group_id='cream'`).run();
    for(const [index,name] of ACAILANDIA_RV_ALL_CREAMS.entries()){
      let row=await db.prepare(`SELECT id FROM acai_complements WHERE group_id='cream' AND name=? ORDER BY id LIMIT 1`).bind(name).first();
      if(!row){await db.prepare(`INSERT INTO acai_complements (group_id,name,price_cents,sort_order,is_active) VALUES ('cream',?,0,?,1)`).bind(name,300+index).run();row=await db.prepare(`SELECT id FROM acai_complements WHERE group_id='cream' AND name=? ORDER BY id LIMIT 1`).bind(name).first();}
      await db.prepare(`UPDATE acai_complements SET price_cents=0,sort_order=?,is_active=1,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(300+index,row.id).run();
      await db.prepare(`UPDATE acai_complements SET is_active=0,updated_at=CURRENT_TIMESTAMP WHERE group_id='cream' AND name=? AND id<>?`).bind(name,row.id).run();
      allCreamIds[name]=Number(row.id);
    }
    const current=(await db.prepare(`SELECT id,name,group_id,sort_order FROM acai_complements WHERE is_active=1 ORDER BY group_id,sort_order,id`).all()).results||[];
    const idsFor=(group,names=null)=>current.filter(row=>row.group_id===group&&(!names||names.includes(row.name))).map(row=>Number(row.id));
    const creamEight=ACAILANDIA_RV_CREAMS.map(name=>allCreamIds[name]);
    const creamFourteen=ACAILANDIA_RV_ALL_CREAMS.map(name=>allCreamIds[name]);
    const milkFlavors=idsFor("flavor",ACAILANDIA_RV_MILKSHAKE_FLAVORS);
    const iceCreamFlavors=idsFor("flavor",ACAILANDIA_RV_ICECREAM_FLAVORS);
    const trufadoFlavors=idsFor("flavor",ACAILANDIA_RV_FLAVORS.slice(0,8));
    const garrafaFlavors=idsFor("flavor",ACAILANDIA_RV_FLAVORS.slice(8));
    const extras=idsFor("extra");
    const selected={6:[...creamEight,...rvToppingIds,...extras],7:[...creamEight,...rvToppingIds,...extras],8:[...creamFourteen,...rvToppingIds],9:creamFourteen,10:[...creamFourteen,...extras],11:[...iceCreamFlavors,...extras],12:milkFlavors,13:milkFlavors,14:milkFlavors,15:milkFlavors,18:[...rvToppingIds,...extras],19:[...rvToppingIds,...extras],20:trufadoFlavors,21:trufadoFlavors,22:garrafaFlavors,23:garrafaFlavors};
    const updates=[];
    for(const [id,selectedIds] of Object.entries(selected))updates.push(db.prepare(`UPDATE products SET selected_complement_ids_json=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(JSON.stringify([...new Set(selectedIds)]),Number(id)));
    updates.push(db.prepare(`UPDATE products SET image_url=?,updated_at=CURRENT_TIMESTAMP WHERE id=8`).bind(ACAILANDIA_PRODUCT_SEED.find(product=>product[0]===8)[6]));
    updates.push(db.prepare(`UPDATE products SET image_url=?,description=?,updated_at=CURRENT_TIMESTAMP WHERE id=18`).bind(ACAILANDIA_PRODUCT_SEED.find(product=>product[0]===18)[6],ACAILANDIA_PRODUCT_SEED.find(product=>product[0]===18)[3]));
    updates.push(db.prepare(`UPDATE products SET image_url=?,description=?,updated_at=CURRENT_TIMESTAMP WHERE id=19`).bind(ACAILANDIA_PRODUCT_SEED.find(product=>product[0]===19)[6],ACAILANDIA_PRODUCT_SEED.find(product=>product[0]===19)[3]));
    updates.push(db.prepare(`UPDATE acai_complements SET name='Calda de Nutela',updated_at=CURRENT_TIMESTAMP WHERE group_id='extra' AND name='Calda de Nutella'`));
    updates.push(db.prepare(`INSERT OR IGNORE INTO acai_complement_migrations (name) VALUES ('rv-menu-detail-parity-2026-10-v4')`));
    await db.batch(updates);
  }
  const individualPotPhotoMigration=await db.prepare(`SELECT name FROM acai_complement_migrations WHERE name='individual-pot-photos-2026-11-v1'`).first();
  if(!individualPotPhotoMigration){
    await db.batch([
      db.prepare(`UPDATE products SET image_url=?,updated_at=CURRENT_TIMESTAMP WHERE id=9`).bind("/uploads/products/d34e2713-d4e5-476d-8023-a2d0cdebea4f.png"),
      db.prepare(`UPDATE products SET image_url=?,updated_at=CURRENT_TIMESTAMP WHERE id=10`).bind("/uploads/products/628e5e4e-bcb7-44a2-8afa-efeaa9c24bb1.png"),
      db.prepare(`UPDATE products SET image_url=?,updated_at=CURRENT_TIMESTAMP WHERE id=11`).bind("/uploads/products/e0f2d91a-2592-466a-a1b8-85e4cecdff2a.jpg"),
      db.prepare(`UPDATE products SET selected_complement_ids_json=(SELECT selected_complement_ids_json FROM products WHERE id=9),updated_at=CURRENT_TIMESTAMP WHERE category='Potes individuais' AND name='Pote de açaí 1 litro'`),
      db.prepare(`UPDATE products SET selected_complement_ids_json=(SELECT selected_complement_ids_json FROM products WHERE id=10),updated_at=CURRENT_TIMESTAMP WHERE category='Potes individuais' AND name='Pote de creme 1 litro'`),
      db.prepare(`UPDATE products SET selected_complement_ids_json=(SELECT selected_complement_ids_json FROM products WHERE id=11),flavors_json=(SELECT flavors_json FROM products WHERE id=11),updated_at=CURRENT_TIMESTAMP WHERE category='Potes individuais' AND name='Pote de sorvete 1 litro'`),
      db.prepare(`INSERT OR IGNORE INTO acai_complement_migrations (name) VALUES ('individual-pot-photos-2026-11-v1')`)
    ]);
  }
  const individualPotPhotoCacheMigration=await db.prepare(`SELECT name FROM acai_complement_migrations WHERE name='individual-pot-photos-2026-11-v2'`).first();
  if(!individualPotPhotoCacheMigration){
    await db.batch([
      db.prepare(`UPDATE products SET image_url=?,updated_at=CURRENT_TIMESTAMP WHERE id=9`).bind("/uploads/products/d34e2713-d4e5-476d-8023-a2d0cdebea4f.png"),
      db.prepare(`UPDATE products SET image_url=?,updated_at=CURRENT_TIMESTAMP WHERE id=10`).bind("/uploads/products/628e5e4e-bcb7-44a2-8afa-efeaa9c24bb1.png"),
      db.prepare(`UPDATE products SET image_url=?,updated_at=CURRENT_TIMESTAMP WHERE id=11`).bind("/uploads/products/e0f2d91a-2592-466a-a1b8-85e4cecdff2a.jpg"),
      db.prepare(`INSERT OR IGNORE INTO acai_complement_migrations (name) VALUES ('individual-pot-photos-2026-11-v2')`)
    ]);
    await clearCatalogCache();
  }
  const individualPotPhotoNamesMigration=await db.prepare(`SELECT name FROM acai_complement_migrations WHERE name='individual-pot-photos-2026-11-v3'`).first();
  if(!individualPotPhotoNamesMigration){
    await db.batch([
      db.prepare(`UPDATE products SET image_url=?,updated_at=CURRENT_TIMESTAMP WHERE category='Potes individuais' AND name='Pote de açaí 500 ml'`).bind("/uploads/products/d34e2713-d4e5-476d-8023-a2d0cdebea4f.png"),
      db.prepare(`UPDATE products SET image_url=?,updated_at=CURRENT_TIMESTAMP WHERE category='Potes individuais' AND name='Pote de creme 500 ml'`).bind("/uploads/products/628e5e4e-bcb7-44a2-8afa-efeaa9c24bb1.png"),
      db.prepare(`UPDATE products SET image_url=?,updated_at=CURRENT_TIMESTAMP WHERE category='Potes individuais' AND name='Pote de sorvete 500 ml'`).bind("/uploads/products/e0f2d91a-2592-466a-a1b8-85e4cecdff2a.jpg"),
      db.prepare(`INSERT OR IGNORE INTO acai_complement_migrations (name) VALUES ('individual-pot-photos-2026-11-v3')`)
    ]);
    await clearCatalogCache();
  }
  primeOperationsSchemaReady=true;
}
async function ensureOperationalColumns(db) {
  if(operationalColumnsReady)return;
  const columns=(await db.prepare(`PRAGMA table_info(orders)`).all()).results||[];
  if(!columns.some(column=>column.name==="table_number"))await db.prepare(`ALTER TABLE orders ADD COLUMN table_number INTEGER`).run();
  if(!columns.some(column=>column.name==="table_name"))await db.prepare(`ALTER TABLE orders ADD COLUMN table_name TEXT`).run();
  try { await db.prepare(`CREATE UNIQUE INDEX IF NOT EXISTS idx_orders_one_active_table ON orders(table_number) WHERE table_number IS NOT NULL AND status NOT IN ('concluido','cancelado')`).run(); } catch (_) {}
  operationalColumnsReady=true;
}
function digits(value,max=20){return clean(value,max).replace(/\D/g,"").slice(0,max)}
function fiscalConfigPublic(row){return {...row,enabled:Boolean(row?.enabled),token_homologation:"",token_production:"",token_homologation_configured:Boolean(row?.token_homologation),token_production_configured:Boolean(row?.token_production),csc_token:"",csc_token_configured:Boolean(row?.csc_token)}}
async function fiscalSetup(db){await ensurePrimeOperationsSchema(db);const [config,products]=await Promise.all([db.prepare(`SELECT * FROM fiscal_config WHERE id=1`).first(),db.prepare(`SELECT p.id,p.name,p.category,p.is_available,COALESCE(f.ncm,'') ncm,COALESCE(f.cest,'') cest,COALESCE(f.cfop,'') cfop,COALESCE(f.csosn,'') csosn,COALESCE(f.pis_cst,'') pis_cst,COALESCE(f.cofins_cst,'') cofins_cst,COALESCE(f.unit,'UN') unit,COALESCE(f.origin,'0') origin FROM products p LEFT JOIN product_fiscal f ON f.product_id=p.id ORDER BY p.sort_order,p.id`).all()]);const rows=products.results||[],complete=rows.filter(p=>/^\d{8}$/.test(p.ncm)&&/^\d{4}$/.test(p.cfop||config.default_cfop)&&/^\d{3}$/.test(p.csosn||config.default_csosn)).length;return {config:fiscalConfigPublic(config),products:rows,documents:[],readiness:{total:rows.length,complete,missing:rows.length-complete,ready:Boolean(config.cnpj&&config.state_registration&&config.municipality_code&&(config.token_homologation||config.token_production)&&complete===rows.length)}}}

const DEFAULT_HOURS = [
  {day:0,label:"Domingo",enabled:true,open:"17:30",close:"23:20"},
  {day:1,label:"Segunda-feira",enabled:true,open:"17:30",close:"23:20"},
  {day:2,label:"Terça-feira",enabled:false,open:"17:30",close:"23:20"},
  {day:3,label:"Quarta-feira",enabled:true,open:"17:30",close:"23:20"},
  {day:4,label:"Quinta-feira",enabled:true,open:"17:30",close:"23:20"},
  {day:5,label:"Sexta-feira",enabled:true,open:"17:30",close:"23:20"},
  {day:6,label:"Sábado",enabled:true,open:"17:30",close:"23:20"}
];

function businessHours(value) {
  const raw = parseJson(value, DEFAULT_HOURS);
  return DEFAULT_HOURS.map(fallback => { const item=raw.find(row=>int(row?.day,-1)===fallback.day)||fallback; return { day:fallback.day,label:fallback.label,enabled:Boolean(item.enabled),open:/^\d{2}:\d{2}$/.test(item.open)?item.open:fallback.open,close:/^\d{2}:\d{2}$/.test(item.close)?item.close:fallback.close }; });
}

function storeAvailability(settings, now = new Date()) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(now).filter(part=>part.type!=="literal").map(part=>[part.type,part.value]));
  const dayMap={Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6},day=dayMap[parts.weekday],minutes=int(parts.hour)*60+int(parts.minute),hours=businessHours(settings.business_hours_json),today=hours.find(row=>row.day===day)||DEFAULT_HOURS[day],toMinutes=value=>{const [hour,minute]=value.split(":").map(Number);return hour*60+minute},scheduled=Boolean(today.enabled&&minutes>=toMinutes(today.open)&&minutes<toMinutes(today.close)),manual=Boolean(settings.manual_closed);
  return { is_open:scheduled&&!manual,scheduled_open:scheduled,manual_closed:manual,manual_closed_reason:clean(settings.manual_closed_reason,160),business_hours:hours,today };
}

const MILK_FALLBACK_FLAVOR_NAMES=["Abacaxi","Abacaxi ao vinho","Ameixa","Amendoim","Beijinho","Brigadeiro","Cupuaçu","Chocomenta","Chocolate branco","Dois chocolates","Frutas vermelhas","Farinha láctea","Ganache","Ganache com Ovomaltine","Ganache com Leite Ninho","Ganache com Oreo","Ganache com Farinha Láctea","Ganache com Paçoca","Leite Ninho","Leite condensado","Maracujá","Morango","Oreo","Ouro Branco","Nutella","Nutella com Ovomaltine","Nutella com Leite Ninho","Nutella com Oreo","Nutella com Farinha Láctea","Nutella com Paçoca","Ovomaltine","Prestígio","Paçoca","Sonho de Valsa","Flocos","Diamante Negro","Bis","Kit Kat","Açaí com Farinha Láctea","Açaí com Morango","Açaí com Paçoca","Açaí com Nutella","Morango com Nutella","Morango com Ninho"];
async function normalizeOrderItems(db, requestedItems) {
  if (!Array.isArray(requestedItems) || !requestedItems.length || requestedItems.length > 50) throw new Error("Adicione ao menos um produto.");
  const requested = requestedItems.map(item => ({
    product_id: int(item?.product_id),
    quantity: Math.max(1, Math.min(20, int(item?.quantity, 1))),
    complements: Array.isArray(item?.complements) ? item.complements : [],
    notes: clean(item?.notes, 300)
  })).filter(item => item.product_id);
  const ids = [...new Set(requested.map(item => item.product_id))];
  if (!ids.length) throw new Error("Pedido sem produtos válidos.");
  const found = await db.prepare(`SELECT id,name,category,price_cents,is_available,complements_json,enable_acai_complements,enable_acai_extras,enable_flavors,flavors_json,selected_complement_ids_json FROM products WHERE id IN (${ids.map(() => "?").join(",")})`).bind(...ids).all();
  const products = new Map(found.results.map(product => [int(product.id), product]));
  if (products.size !== ids.length || [...products.values()].some(product => !product.is_available)) throw new Error("Um produto do pedido não está disponível.");
  const centralComplements=(await db.prepare(`SELECT id,name,price_cents,group_id,is_active FROM acai_complements WHERE is_active=1`).all()).results||[];
  return requested.map(item => {
    const product = products.get(item.product_id);
    const allowed = new Map(),addAllowed=option=>{const normalized={...option,group_id:clean(option.group_id,20)};allowed.set(`${normalized.group_id}|${normalized.name.toLocaleLowerCase("pt-BR")}`,normalized);if(!allowed.has(normalized.name.toLocaleLowerCase("pt-BR")))allowed.set(normalized.name.toLocaleLowerCase("pt-BR"),normalized)};
    for(const option of cleanComplements(product.complements_json))addAllowed(option);
    const selectedCatalogIds=parseJson(product.selected_complement_ids_json,[]).map(Number).filter(Number.isFinite);
    for(const option of centralComplements){if(selectedCatalogIds.length&&!selectedCatalogIds.includes(Number(option.id)))continue;if(selectedCatalogIds.length||allowed.has(String(option.name).toLocaleLowerCase("pt-BR"))||(!selectedCatalogIds.length&&[12,13,14,15].includes(int(product.id))&&option.group_id==="flavor"&&MILK_FALLBACK_FLAVOR_NAMES.includes(option.name)))addAllowed({name:option.name,group_id:option.group_id,price_cents:option.group_id==="extra"?int(option.price_cents):0,max_quantity:1})}
    const flavors=cleanFlavors(product.flavors_json),selectedFlavorIds=new Set(centralComplements.filter(option=>String(option.group_id).startsWith("flavor")&&(!selectedCatalogIds.length||selectedCatalogIds.includes(Number(option.id)))).map(option=>String(option.name).toLocaleLowerCase("pt-BR")));
    if(bool(product.enable_flavors))for(const flavor of flavors){const key=flavor.toLocaleLowerCase("pt-BR");if(!selectedCatalogIds.length||selectedFlavorIds.has(key))addAllowed({name:flavor,group_id:"flavor",price_cents:0,max_quantity:1})}
    if([12,13,14,15].includes(int(product.id)))for(const option of [...allowed.values()].filter(option=>option.group_id==="flavor"))addAllowed({...option,group_id:"flavor_extra",price_cents:200,max_quantity:1});
    const selected = [];
    for (const raw of item.complements.slice(0, 20)) {
      const name=clean(raw?.name,80).toLocaleLowerCase("pt-BR"),group=clean(raw?.group_id,20),option=allowed.get(group?`${group}|${name}`:name);
      if (!option) continue;
      const quantity = Math.max(1, Math.min(option.max_quantity, int(raw?.quantity, 1)));
      selected.push({ name:option.name, group_id:option.group_id, price_cents:option.price_cents, quantity });
    }
    const productId=int(product.id),groupCount=group=>selected.filter(option=>option.group_id===group).length,productRules={1:{size:[1,1]},3:{size:[1,1]},4:{size:[1,1]},5:{size:[1,1]},6:{cream:[1,1],rv_topping:[0,3]},7:{cream:[1,1],rv_topping:[0,3]},8:{size:[1,1],cream:[1,1],rv_topping:[0,5]},9:{size:[1,1],cream:[1,1]},10:{size:[1,1],cream:[1,1]},11:{size:[1,1],flavor:[1,3]},12:{flavor:[1,2],flavor_extra:[0,3]},13:{flavor:[1,2],flavor_extra:[0,3]},14:{flavor:[1,2],flavor_extra:[0,3]},15:{flavor:[1,2],flavor_extra:[0,3]},18:{rv_topping:[0,5]},19:{rv_topping:[0,5]}},rules=product.category==="Potes individuais"?(String(product.name).toLocaleLowerCase("pt-BR").includes("sorvete")?{flavor:[1,3]}:{cream:[1,1]}):(product.category==="Copos trufados"?{size:[1,1]}:(productRules[productId]||{}));
    for(const [group,[minimum,maximum]] of Object.entries(rules)){const count=groupCount(group);if(count<minimum||count>maximum)throw new Error(`${product.name}: selecione ${minimum===maximum?`exatamente ${minimum}`:`de ${minimum} a ${maximum}`} opção(ões) em ${group==="rv_topping"?"Acompanhamentos grátis":group==="size"?"Tamanho":group==="cream"?"Açaí ou creme":group==="flavor"?"Sabores":group==="flavor_extra"?"Sabores extras":group}.`)}
    const extraLimit=product.category==="Potes individuais"||[6,7,10,11,18,19].includes(productId)?10:20;if(bool(product.enable_acai_extras)&&selected.filter(option=>option.group_id==="extra").length>extraLimit)throw new Error(`${product.name}: escolha no máximo ${extraLimit} extras.`);
    const requiresFlavor=bool(product.enable_flavors),selectedFlavor=selected.find(option=>option.group_id==="flavor");
    if(requiresFlavor&&(!flavors.length||!selectedFlavor))throw new Error(`Escolha um sabor válido para ${product.name}.`);
    const additions = selected.reduce((sum, option) => sum + option.price_cents * option.quantity, 0);
    // Garrafinhas trufadas e milk shakes têm sabor obrigatório, mas o sabor já
    // está incluído no preço do tamanho. Nunca some os dois valores.
    const flavorIncludedInBasePrice=false;
    const unitPrice=flavorIncludedInBasePrice?product.price_cents:product.price_cents + additions;
    return { product_id:product.id, product_name:product.name, quantity:item.quantity, unit_price_cents:unitPrice, complements:selected, notes:item.notes };
  });
}

async function shortOrderCode(db) {
  for (let attempt = 0; attempt < 12; attempt++) {
    const bytes = crypto.getRandomValues(new Uint8Array(4));
    const code = `${String(((bytes[0] << 8) | bytes[1]) % 1000).padStart(3,"0")}${String.fromCharCode(65 + bytes[2] % 26)}`;
    if (!(await db.prepare(`SELECT id FROM orders WHERE id=?`).bind(code).first())) return code;
  }
  return `${String(Date.now()).slice(-3)}${String.fromCharCode(65 + crypto.getRandomValues(new Uint8Array(1))[0] % 26)}`;
}

const BRANCHES={"acailandia":{id:"acailandia",name:"Açailandia PE — São Gonçalo"}};
function validBranch(value){return BRANCHES[value]?value:"acailandia"}

async function getCatalog(env, includeAdminSettings = false, branchId = "acailandia") {
  await seed(env.DB);
  branchId=validBranch(branchId);
  const [settingsRow, branch, productRows, neighborhoodFeeRows, rateRows] = await Promise.all([
    env.DB.prepare(`SELECT * FROM settings WHERE id=1`).first(),
    env.DB.prepare(`SELECT * FROM branches WHERE id=? AND is_active=1`).bind(branchId).first(),
    env.DB.prepare(`SELECT p.*,COALESCE(pb.is_available,1) AS branch_available,COALESCE(s.sales_count,0) AS sales_count FROM products p LEFT JOIN product_branches pb ON pb.product_id=p.id AND pb.branch_id=? LEFT JOIN (SELECT oi.product_id,SUM(oi.quantity) AS sales_count FROM order_items oi JOIN orders o ON o.id=oi.order_id WHERE o.status!='cancelado' GROUP BY oi.product_id) s ON s.product_id=p.id ORDER BY p.sort_order,p.id`).bind(branchId).all(),
    env.DB.prepare(`SELECT city,neighborhood,distance_km,fee_cents FROM branch_neighborhood_fees WHERE branch_id=? ORDER BY city,neighborhood`).bind(branchId).all(),
    env.DB.prepare(`SELECT from_km,to_km,fee_cents FROM branch_delivery_rates WHERE branch_id=? ORDER BY from_km`).bind(branchId).all()
  ]);
  const { print_bridge_key, reception_printer, kitchen_printer, delivery_neighborhood_fees_json, category_order_json, business_hours_json, pedeai_enabled, pedeai_environment, pedeai_store_id, pedeai_client_id, pedeai_api_base_url, pedeai_api_token, pedeai_webhook_secret, pedeai_last_sync_at, pedeai_last_error, ...publicSettings } = settingsRow;
  const configuredOrder = parseJson(category_order_json, []).map(value => clean(value,80)).filter(Boolean);
  const existingCategories = [...new Set(productRows.results.map(product => product.category))];
  const categories = [...configuredOrder.filter(category => existingCategories.includes(category)), ...existingCategories.filter(category => !configuredOrder.includes(category))];
  const categoryPosition = new Map(categories.map((category,index) => [category,index]));
  const featuredProductLimit=Math.max(1,Math.min(30,int(settingsRow.featured_product_limit,15)));
  const ranked = [...productRows.results].filter(product => product.is_available).sort((a,b) => int(b.sales_count)-int(a.sales_count) || int(b.is_featured)-int(a.is_featured) || int(a.sort_order)-int(b.sort_order));
  const automaticFeatured = new Set(ranked.slice(0,featuredProductLimit).map(product => int(product.id)));
  const sortedProducts = [...productRows.results].sort((a,b) => (categoryPosition.get(a.category) ?? 999)-(categoryPosition.get(b.category) ?? 999) || int(a.sort_order)-int(b.sort_order) || int(a.id)-int(b.id));
  return {
    settings: { ...publicSettings, store_name:branch?.name||"Açailandia PE", store_address:branch?.address||publicSettings.store_address, branch_id:branchId, whatsapp_message:settingsRow.whatsapp_message||"", fiado_message:settingsRow.fiado_message||"", branch_name:branch?.name||BRANCHES[branchId].name, ...storeAvailability(settingsRow), ...(includeAdminSettings?{reception_printer,kitchen_printer,pedeai_enabled:Boolean(pedeai_enabled),pedeai_environment:pedeai_environment||"sandbox",pedeai_store_id:pedeai_store_id||"",pedeai_client_id:pedeai_client_id||"",pedeai_api_base_url:pedeai_api_base_url||"",pedeai_api_token_configured:Boolean(pedeai_api_token),pedeai_webhook_secret_configured:Boolean(pedeai_webhook_secret),pedeai_last_sync_at:pedeai_last_sync_at||"",pedeai_last_error:pedeai_last_error||""}:{}), delivery_neighborhood_fees:neighborhoodFeeRows.results, delivery_rate_tiers:rateRows.results, waiter_fee_enabled:Boolean(settingsRow.waiter_fee_enabled), auto_print_enabled:Boolean(settingsRow.auto_print_enabled), delivery_surcharge_enabled:Boolean(settingsRow.delivery_surcharge_enabled), print_bridge_configured:Boolean(print_bridge_key) },
    categories,
    products: sortedProducts.filter(p=>includeAdminSettings||int(p.id)!==2).map(p => ({ ...p, image_url:hostedImageUrl(p.image_url), image_gallery:parseJson(p.image_gallery_json,[]).map(hostedImageUrl).filter(Boolean), complements:cleanComplements(p.complements_json), flavors:cleanFlavors(p.flavors_json), selected_complement_ids:parseJson(p.selected_complement_ids_json,[]).map(Number).filter(Number.isFinite), enable_acai_complements:Boolean(p.enable_acai_complements), enable_acai_extras:Boolean(p.enable_acai_extras), enable_flavors:Boolean(p.enable_flavors), is_featured:automaticFeatured.has(int(p.id)), is_promo:Boolean(p.is_promo), catalog_available:Boolean(p.is_available), branch_available:Boolean(p.branch_available), is_available:Boolean(p.is_available)&&Boolean(p.branch_available) })),
    acai_complements: (await env.DB.prepare(`SELECT * FROM acai_complements ${includeAdminSettings?"":"WHERE is_active=1 "}ORDER BY group_id,sort_order,id`).all()).results
  };
}

let fiadoSchemaReady=false;
async function ensureFiadoTable(db){
  if(fiadoSchemaReady)return;
  await db.prepare(`CREATE TABLE IF NOT EXISTS fiado (id INTEGER PRIMARY KEY AUTOINCREMENT,branch_id TEXT NOT NULL DEFAULT 'acailandia',order_id TEXT NOT NULL,customer_name TEXT NOT NULL DEFAULT '',phone TEXT NOT NULL DEFAULT '',amount_cents INTEGER NOT NULL DEFAULT 0,paid_cents INTEGER NOT NULL DEFAULT 0,original_total_cents INTEGER NOT NULL DEFAULT 0,original_method TEXT NOT NULL DEFAULT 'dinheiro',status TEXT NOT NULL DEFAULT 'aberto',notes TEXT NOT NULL DEFAULT '',created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,paid_at TEXT)`).run();
  try{await db.prepare(`ALTER TABLE cash_register_sessions ADD COLUMN fiado_cents INTEGER NOT NULL DEFAULT 0`).run()}catch(error){if(!/duplicate column/i.test(String(error?.message||error)))throw error}
  fiadoSchemaReady=true;
}

async function cashRegisterSummary(db,branchId){
  await ensureFiadoTable(db);
  const active=await db.prepare(`SELECT * FROM cash_register_sessions WHERE branch_id=? AND status='open' ORDER BY id DESC LIMIT 1`).bind(branchId).first();
  const sessions=(await db.prepare(`SELECT * FROM cash_register_sessions WHERE branch_id=? ORDER BY opened_at DESC LIMIT 7`).bind(branchId).all()).results||[];
  if(!active)return {active:null,history:sessions};
  const [sales,changes,entries,fiadoRow]=await Promise.all([
    db.prepare(`SELECT COALESCE(SUM(CASE WHEN payment_method='misto' THEN COALESCE((SELECT SUM(amount_cents) FROM order_payments WHERE order_id=orders.id AND method='dinheiro'),0) WHEN payment_status='pago' AND payment_method='dinheiro' THEN total_cents ELSE 0 END - CASE WHEN payment_status='pago' THEN COALESCE((SELECT SUM(amount_cents) FROM order_partial_payments WHERE order_id=orders.id AND voided_at IS NULL AND method='dinheiro'),0) ELSE 0 END),0) + COALESCE((SELECT SUM(p.received_cents) FROM order_partial_payments p JOIN orders o ON o.id=p.order_id WHERE o.branch_id=? AND p.method='dinheiro' AND datetime(p.created_at)>=datetime(?)),0) - COALESCE((SELECT SUM(p.amount_cents) FROM order_partial_payments p JOIN orders o ON o.id=p.order_id WHERE o.branch_id=? AND p.method='dinheiro' AND datetime(p.voided_at)>=datetime(?)),0) AS value FROM orders WHERE branch_id=? AND status!='cancelado' AND updated_at>=?`).bind(branchId,active.opened_at,branchId,active.opened_at,branchId,active.opened_at).first(),
    db.prepare(`SELECT COALESCE(SUM(COALESCE(change_for_cents,0)-COALESCE((SELECT SUM(received_cents-amount_cents) FROM order_partial_payments WHERE order_id=orders.id AND voided_at IS NULL AND method='dinheiro'),0)),0) + COALESCE((SELECT SUM(p.received_cents-p.amount_cents) FROM order_partial_payments p JOIN orders o ON o.id=p.order_id WHERE o.branch_id=? AND p.method='dinheiro' AND datetime(p.created_at)>=datetime(?)),0) AS value FROM orders WHERE branch_id=? AND (payment_status='pago' OR payment_method='misto') AND status!='cancelado' AND updated_at>=?`).bind(branchId,active.opened_at,branchId,active.opened_at).first(),
    db.prepare(`SELECT COALESCE(SUM(CASE WHEN entry_type='in' THEN amount_cents ELSE 0 END),0) AS cash_in,COALESCE(SUM(CASE WHEN entry_type='out' THEN amount_cents ELSE 0 END),0) AS cash_out FROM cash_register_entries WHERE session_id=?`).bind(active.id).first(),
    db.prepare(`SELECT COALESCE(SUM(amount_cents),0) AS value FROM fiado WHERE branch_id=? AND original_method='dinheiro' AND created_at>=?`).bind(branchId,active.opened_at).first()
  ]);
  const current={...active,cash_sales_cents:int(sales?.value),change_cents:int(changes?.value),cash_in_cents:int(entries?.cash_in),cash_out_cents:int(entries?.cash_out),fiado_cents:int(fiadoRow?.value)};
  current.expected_cash_cents=Math.max(0,int(current.opening_cash_cents)+current.cash_sales_cents-current.change_cents+current.cash_in_cents-current.cash_out_cents);
  return {active:current,history:sessions};
}

async function cashRegisterAction(env,branchId,body){
  const action=clean(body?.action,20),summary=await cashRegisterSummary(env.DB,branchId),active=summary.active;
  if(action==='open'){
    if(active)throw new Error('Já existe um caixa aberto nesta unidade.');
    const opening=Math.max(0,int(body?.opening_cash_cents));
    await env.DB.prepare(`INSERT INTO cash_register_sessions (branch_id,opening_cash_cents,expected_cash_cents,status) VALUES (?,?,?,'open')`).bind(branchId,opening,opening).run();
  }else if(action==='entry'){
    if(!active)throw new Error('Abra o caixa antes de registrar entrada ou sangria.');
    const type=body?.entry_type==='out'?'out':'in',amount=Math.max(1,int(body?.amount_cents));
    await env.DB.prepare(`INSERT INTO cash_register_entries (session_id,branch_id,entry_type,amount_cents,reason) VALUES (?,?,?,?,?)`).bind(active.id,branchId,type,amount,clean(body?.reason,160)).run();
  }else if(action==='close'){
    if(!active)throw new Error('Não há caixa aberto nesta unidade.');
    const expected=active.expected_cash_cents,reported=Math.max(0,int(body?.reported_closing_cents));
    await env.DB.prepare(`UPDATE cash_register_sessions SET closed_at=CURRENT_TIMESTAMP,fiado_cents=?,reported_closing_cents=?,cash_sales_cents=?,change_cents=?,cash_in_cents=?,cash_out_cents=?,expected_cash_cents=?,difference_cents=?,closing_notes=?,status='closed' WHERE id=?`).bind(active.fiado_cents,reported,active.cash_sales_cents,active.change_cents,active.cash_in_cents,active.cash_out_cents,expected,reported-expected,clean(body?.closing_notes,500),active.id).run();
  }else throw new Error('Ação de caixa inválida.');
  return cashRegisterSummary(env.DB,branchId);
}
async function cashierBranch(request,env){
  if(!env.SESSION_SECRET)return null; const token=cookieMap(request).loja_cashier; if(!token)return null;
  const [branchId,expires,signature]=token.split("."); if(!BRANCHES[branchId]||!expires||!signature||Number(expires)<Date.now())return null;
  return signature===await hmac(`${branchId}.${expires}.cashier`,env.SESSION_SECRET)?branchId:null;
}

async function counterOrderItems(env, body, settings) {
  const requestedItems=Array.isArray(body?.items)?body.items:[];
  const items = requestedItems.length ? await normalizeOrderItems(env.DB,requestedItems) : [];
  const selfServiceEntries=Array.isArray(body?.self_service_items)
    ? body.self_service_items
    : (body?.self_service?[body.self_service]:[]);
  for(const entry of selfServiceEntries){
    const grams=Math.max(0,int(entry?.grams)),capturedAt=clean(entry?.captured_at,40),manual=bool(entry?.manual);
    const hasTimezone=/(?:Z|[+-]\d{2}:?\d{2})$/i.test(capturedAt),normalizedAt=hasTimezone?capturedAt:(capturedAt.includes("T")?`${capturedAt}Z`:`${capturedAt.replace(" ","T")}Z`),capturedMs=Date.parse(normalizedAt);
    if(!grams||grams>30000)throw new Error("Peso do self-service inválido.");
    if(!manual&&(!capturedAt||!Number.isFinite(capturedMs)||(entry?.capture_source!=="local_bridge"&&capturedMs>Date.now()+60000)))throw new Error("A leitura da balança é inválida. Pese novamente o self-service.");
    const pricePerKg=Math.max(1,int(settings.self_service_price_per_kg_cents||3000)),totalCents=Math.round(grams*pricePerKg/1000);
    items.push({product_id:null,product_name:`Self-service ${String(grams/1000).replace(".",",")} kg`,quantity:1,unit_price_cents:totalCents,complements:[],notes:`Peso: ${grams} g • ${new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(pricePerKg/100)}/kg • ${manual?"peso manual auditado":"leitura automática Prix 3 Toledo"}`});
  }
  return {items,selfServiceEntries};
}

async function createOrder(env, body, channel) {
  const branchId=validBranch(body?.branch_id);
  const settings = await env.DB.prepare(`SELECT * FROM settings WHERE id=1`).first();
  const counterItems=channel==="counter"?await counterOrderItems(env,body,settings):null;
  const items=counterItems?counterItems.items:(Array.isArray(body?.items)&&body.items.length?await normalizeOrderItems(env.DB,body.items):[]);
  const openingEmptyTable=channel==="counter"&&body?.open_table===true&&body?.order_type==="dine_in";
  if(!items.length&&!openingEmptyTable)throw new Error("Pedido sem produtos válidos.");
  const subtotal = items.reduce((sum, item) => sum + item.quantity * item.unit_price_cents, 0);
  if (channel === "online" && !storeAvailability(settings).is_open) throw new Error("A loja está fechada no momento. Consulte os horários de funcionamento.");
  if (channel === "online" && subtotal < settings.minimum_order_cents) throw new Error("O pedido não atingiu o valor mínimo.");
  const requestedOrderType=clean(body.order_type,20);
  const orderType = new Set(["pickup","dine_in","delivery"]).has(requestedOrderType) ? requestedOrderType : "pickup";
  const tableNumber = channel === "counter" && orderType === "dine_in" ? int(body.table_number) : 0;
  if (channel === "counter" && orderType === "dine_in") {
    const tableSettings = await env.DB.prepare(`SELECT table_count FROM settings WHERE id=1`).first();
    if (!tableNumber || tableNumber < 1 || tableNumber > int(tableSettings?.table_count)) throw new Error("Selecione uma mesa disponível.");
    const occupied = await env.DB.prepare(`SELECT id FROM orders WHERE table_number=? AND status NOT IN ('concluido','cancelado') LIMIT 1`).bind(tableNumber).first();
    if (occupied) throw new Error("Esta mesa já está ocupada. Finalize ou cancele o pedido anterior antes de reutilizá-la.");
  }
  const city = clean(body.city, 30);
  const neighborhood = clean(body.neighborhood, 100);
  // A taxa é definida no fechamento da conta, nunca na abertura da comanda.
  const waiterFee = 0;
  const branchFee=orderType === "delivery" ? await env.DB.prepare(`SELECT fee_cents FROM branch_neighborhood_fees WHERE branch_id=? AND city=? AND lower(neighborhood)=lower(?)`).bind(branchId,city,neighborhood).first() : null;
  const deliveryFee = orderType === "delivery" ? (branchFee?int(branchFee.fee_cents):deliveryFeeFor(settings, city, neighborhood)) : 0;
  const total = subtotal + waiterFee + deliveryFee;
  const selectedPaymentMethod = paymentMethod(body.payment_method);
  const initialStatus = orderType === "delivery" && channel === "online" ? "confirmado" : "novo";
  const initialPaymentStatus = channel === "counter"
    ? (clean(body.payment_status,20) === "aberto" ? "aberto" : "pago")
    : (selectedPaymentMethod === "pix" ? "aberto" : "pago");
  const id = await shortOrderCode(env.DB);
  const customerName = clean(body.customer_name, 80) || (channel === "counter" ? "Balcão" : "Cliente");
  const phone = clean(body.phone, 30);
  const street = clean(body.street, 160);
  const houseNumber = clean(body.house_number, 20);
  const block = clean(body.block, 40);
  const referencePoint = clean(body.reference_point, 160);
  const complement = clean(body.complement, 120);
  const mapsUrl = googleMapsUrl(body.maps_url);
  if (channel === "online") {
    if (!clean(body.customer_name,80)) throw new Error("Informe seu nome.");
    if (!/^\d{11}$/.test(phone.replace(/\D/g,""))) throw new Error("Informe um WhatsApp válido com DDD.");
  }
  if (orderType === "delivery") {
    if (!city) throw new Error("Selecione a cidade.");
    if (!neighborhood || !street || !houseNumber) throw new Error("Preencha cidade, bairro, rua e número do endereço.");
    if (!branchFee) throw new Error("Selecione um bairro da lista para calcular a taxa de entrega.");
  }
  const address = orderType === "delivery" ? `${street}, ${houseNumber}${block?` - Bloco ${block}`:""} - ${neighborhood}, ${city}${referencePoint?`. Referência: ${referencePoint}`:""}${complement?`. Complemento: ${complement}`:""}` : "";
  const statements = [env.DB.prepare(`INSERT INTO orders
    (id,branch_id,channel,customer_name,phone,order_type,address,city,neighborhood,street,house_number,block,reference_point,complement,maps_url,payment_method,payment_status,change_for_cents,notes,status,subtotal_cents,delivery_fee_cents,waiter_fee_cents,total_cents,table_number)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).bind(id,branchId,channel,customerName,phone,orderType,address,city,neighborhood,street,houseNumber,block,referencePoint,complement,mapsUrl,selectedPaymentMethod,initialPaymentStatus,body.change_for_cents == null ? null : int(body.change_for_cents),clean(body.notes,500),initialStatus,subtotal,deliveryFee,waiterFee,total,tableNumber||null)];
  for (const item of items) statements.push(env.DB.prepare(`INSERT INTO order_items (order_id,product_id,product_name,quantity,unit_price_cents,complements_json,notes) VALUES (?,?,?,?,?,?,?)`).bind(id,item.product_id,item.product_name,item.quantity,item.unit_price_cents,JSON.stringify(item.complements),item.notes));
  const abandonedCartId = clean(body?.abandoned_cart_id, 64);
  if (channel === "online" && /^[0-9a-f-]{20,64}$/i.test(abandonedCartId)) statements.push(env.DB.prepare(`UPDATE abandoned_carts SET status='converted',updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(abandonedCartId));
  statements.push(auditStatement(env.DB,"order_created","order",id,`Pedido ${id} criado`,{ channel,customer_name:customerName,order_type:orderType,payment_status:initialPaymentStatus,payment_method:selectedPaymentMethod,total_cents:total,table_number:tableNumber||null,self_service:(counterItems?.selfServiceEntries||[]).map(entry=>({grams:int(entry?.grams),manual:bool(entry?.manual)})) }));
  if (settings.auto_print_enabled && items.length) {
    const copies=Math.max(1,Math.min(5,int(settings.print_copies,1)));
    if (channel === "counter") {
      if ((clean(settings.kitchen_printer,120)||clean(settings.reception_printer,120)) && items.some(item=>isMilkshakeName(item.product_name))) for (let copy=0;copy<copies;copy++) statements.push(env.DB.prepare(`INSERT INTO print_jobs (order_id,target,status) VALUES (?,'prep','pending')`).bind(id));
    } else {
    if (clean(settings.reception_printer,120)) for (let copy=0;copy<copies;copy++) statements.push(env.DB.prepare(`INSERT INTO print_jobs (order_id,target,status) VALUES (?,'reception','pending')`).bind(id));
    if (clean(settings.kitchen_printer,120) && settings.kitchen_printer !== settings.reception_printer) for (let copy=0;copy<copies;copy++) statements.push(env.DB.prepare(`INSERT INTO print_jobs (order_id,target,status) VALUES (?,'kitchen','pending')`).bind(id));
    }
  }
  await env.DB.batch(statements);
  await clearCatalogCache();
  return { id, branch_id:branchId, subtotal_cents:subtotal, delivery_fee_cents:deliveryFee, waiter_fee_cents:waiterFee, total_cents:total, status:initialStatus, channel, table_number:tableNumber||null, customer_name:customerName, phone, order_type:orderType, city, neighborhood, street, house_number:houseNumber, block, reference_point:referencePoint, complement, maps_url:mapsUrl, payment_method:selectedPaymentMethod, payment_status:initialPaymentStatus, notes:clean(body.notes,500), items };
}

async function appendCounterOrderItems(env, orderId, body, branchId) {
  const order=await env.DB.prepare(`SELECT * FROM orders WHERE id=? AND branch_id=? AND channel='counter'`).bind(orderId,branchId).first();
  if(!order)throw new Error("Pedido não encontrado nesta unidade.");
  if(order.status==="cancelado")throw new Error("Não é possível adicionar itens a um pedido cancelado.");
  if(order.payment_status!=="aberto")throw new Error("Este pedido já foi pago. Reabra o pagamento antes de adicionar itens.");
  const settings=await env.DB.prepare(`SELECT * FROM settings WHERE id=1`).first();
  const {items,selfServiceEntries}=await counterOrderItems(env,body,settings);
  if(!items.length)throw new Error("Adicione pelo menos um produto ou uma pesagem.");
  const addedSubtotal=items.reduce((sum,item)=>sum+item.quantity*item.unit_price_cents,0),subtotal=Math.max(0,int(order.subtotal_cents))+addedSubtotal;
  const waiterFee=order.waiter_fee_cents&&order.subtotal_cents?Math.round(subtotal*int(order.waiter_fee_cents)/int(order.subtotal_cents)):0;
  const total=subtotal+Math.max(0,int(order.delivery_fee_cents))+waiterFee;
  const statements=[];
  for(const item of items)statements.push(env.DB.prepare(`INSERT INTO order_items (order_id,product_id,product_name,quantity,unit_price_cents,complements_json,notes) VALUES (?,?,?,?,?,?,?)`).bind(order.id,item.product_id,item.product_name,item.quantity,item.unit_price_cents,JSON.stringify(item.complements),item.notes));
  statements.push(env.DB.prepare(`UPDATE orders SET subtotal_cents=?,waiter_fee_cents=?,total_cents=?,updated_at=CURRENT_TIMESTAMP WHERE id=? AND branch_id=?`).bind(subtotal,waiterFee,total,order.id,branchId));
  statements.push(auditStatement(env.DB,"cashier_order_items_added","order",order.id,`Caixa adicionou ${items.length} item(ns) ao pedido ${order.id}`,{branch_id:branchId,added_subtotal_cents:addedSubtotal,total_cents:total,self_service:selfServiceEntries.map(entry=>({grams:int(entry?.grams),manual:bool(entry?.manual)}))}));
  addMilkshakePrintJobs(env,statements,order.id,settings,items);
  await env.DB.batch(statements);
  return {ok:true,id:order.id,subtotal_cents:subtotal,waiter_fee_cents:waiterFee,delivery_fee_cents:Math.max(0,int(order.delivery_fee_cents)),total_cents:total,items_added:items.length};
}

async function saveAbandonedCart(env, body) {
  const id = clean(body?.id, 64), customerName = clean(body?.customer_name, 80), phone = clean(body?.phone, 30).replace(/\D/g,"");
  if (!/^[0-9a-f-]{20,64}$/i.test(id)) throw new Error("Identificador do carrinho inválido.");
  if (!customerName || !/^\d{11}$/.test(phone)) throw new Error("Informe nome e WhatsApp válidos.");
  const items = await normalizeOrderItems(env.DB, body?.items);
  const subtotal = items.reduce((sum,item) => sum + item.quantity * item.unit_price_cents, 0);
  const settings = await env.DB.prepare(`SELECT * FROM settings WHERE id=1`).first();
  const requestedOrderType=clean(body?.order_type,20);
  const orderType = new Set(["pickup","dine_in","delivery"]).has(requestedOrderType) ? requestedOrderType : "pickup";
  const city = clean(body?.city,30), neighborhood = clean(body?.neighborhood,100);
  const deliveryFee = orderType === "delivery" ? deliveryFeeFor(settings,city,neighborhood) : 0;
  const safeItems = items.map(item => ({ product_id:item.product_id, product_name:item.product_name, quantity:item.quantity, unit_price_cents:item.unit_price_cents, complements:item.complements, notes:item.notes }));
  await env.DB.prepare(`INSERT INTO abandoned_carts
    (id,customer_name,phone,order_type,city,neighborhood,street,house_number,block,reference_point,complement,payment_method,notes,items_json,subtotal_cents,delivery_fee_cents,total_cents,status,updated_at)
    VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,'active',CURRENT_TIMESTAMP)
    ON CONFLICT(id) DO UPDATE SET customer_name=excluded.customer_name,phone=excluded.phone,order_type=excluded.order_type,city=excluded.city,neighborhood=excluded.neighborhood,street=excluded.street,house_number=excluded.house_number,block=excluded.block,reference_point=excluded.reference_point,complement=excluded.complement,payment_method=excluded.payment_method,notes=excluded.notes,items_json=excluded.items_json,subtotal_cents=excluded.subtotal_cents,delivery_fee_cents=excluded.delivery_fee_cents,total_cents=excluded.total_cents,status=CASE WHEN abandoned_carts.status='converted' THEN 'converted' ELSE 'active' END,updated_at=CURRENT_TIMESTAMP`)
    .bind(id,customerName,phone,orderType,city,neighborhood,clean(body?.street,160),clean(body?.house_number,20),clean(body?.block,40),clean(body?.reference_point,160),clean(body?.complement,120),paymentMethod(body?.payment_method),clean(body?.notes,500),JSON.stringify(safeItems),subtotal,deliveryFee,subtotal+deliveryFee).run();
  return { ok:true,id };
}

async function listAbandonedCarts(env) {
  const rows = (await env.DB.prepare(`SELECT * FROM abandoned_carts WHERE status='active' AND updated_at >= datetime('now','-8 days') ORDER BY updated_at DESC LIMIT 100`).all()).results;
  return rows.map(row => { let items=[]; try { items=JSON.parse(row.items_json||"[]") } catch {} return { ...row, items }; });
}

async function listAdminOrders(env, branchId="") {
  const branch=branchId?validBranch(branchId):"";
  const orders = (await (branch?env.DB.prepare(`SELECT orders.*,COALESCE((SELECT SUM(total_cents) FROM order_bill_splits WHERE order_id=orders.id),0) AS split_paid_cents FROM orders WHERE branch_id=? ORDER BY datetime(created_at) DESC LIMIT 200`).bind(branch):env.DB.prepare(`SELECT orders.*,COALESCE((SELECT SUM(total_cents) FROM order_bill_splits WHERE order_id=orders.id),0) AS split_paid_cents FROM orders ORDER BY datetime(created_at) DESC LIMIT 200`)).all()).results;
  if (!orders.length) return [];
  // Evita exceder o limite de parâmetros do D1 quando a lista estiver cheia.
  const items = (await env.DB.prepare(`SELECT oi.*,tl.label AS table_label FROM order_items oi LEFT JOIN table_item_labels tl ON tl.order_item_id=oi.id INNER JOIN (SELECT id FROM orders ORDER BY datetime(created_at) DESC LIMIT 200) recent_orders ON recent_orders.id=oi.order_id ORDER BY oi.id`).all()).results;
  const grouped = new Map();
  for (const item of items) { if (!grouped.has(item.order_id)) grouped.set(item.order_id, []); grouped.get(item.order_id).push(item); }
  const partialRows=(await env.DB.prepare(`SELECT p.* FROM order_partial_payments p JOIN orders o ON o.id=p.order_id WHERE p.voided_at IS NULL AND o.payment_status='aberto' AND o.status NOT IN ('cancelado','concluido') ORDER BY p.created_at,p.id`).all()).results||[];
  const partials=new Map();for(const item of partialRows){if(!partials.has(item.order_id))partials.set(item.order_id,[]);partials.get(item.order_id).push(item)}
  return orders.map(o => ({ ...o, items: grouped.get(o.id) || [], partial_payments:partials.get(o.id)||[] }));
}

async function publicCatalog(env, branchId) {
  const cache = null;
  const response=json(await getCatalog(env,false,branchId),200,{"cache-control":`public, max-age=${CATALOG_CACHE_SECONDS}, s-maxage=${CATALOG_CACHE_SECONDS}`});
  if (cache) { try { await cache.put(CATALOG_CACHE_KEY,response.clone()); } catch {} }
  return response;
}

function brazilCalendar(now=new Date()) {
  const parts=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",month:"2-digit",day:"2-digit",weekday:"short",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(now).filter(part=>part.type!=="literal").map(part=>[part.type,part.value]));
  return { date:`${parts.year}-${parts.month}-${parts.day}`,weekday:({Sun:0,Mon:1,Tue:2,Wed:3,Thu:4,Fri:5,Sat:6})[parts.weekday],minutes:int(parts.hour)*60+int(parts.minute) };
}

function visitWindowOpen(settings, now=new Date()) {
  const local=brazilCalendar(now),hours=businessHours(settings?.business_hours_json),today=hours.find(row=>row.day===local.weekday)||DEFAULT_HOURS[local.weekday];
  const [hour,minute]=String(today.open||"17:30").split(":").map(Number);
  return Boolean(today.enabled&&local.minutes>=hour*60+minute);
}

async function visitSummary(env, from, to, branchId = "") {
  const local=brazilCalendar(),monthStart=`${local.date.slice(0,7)}-01`,rangeFrom=/^\d{4}-\d{2}-\d{2}$/.test(from||"")?from:monthStart,rangeTo=/^\d{4}-\d{2}-\d{2}$/.test(to||"")?to:local.date;
  const settings=await env.DB.prepare(`SELECT business_hours_json FROM settings WHERE id=1`).first(),hours=businessHours(settings?.business_hours_json).filter(row=>row.enabled);
  if(!hours.length)return { today:0,total:0,period:0,from:rangeFrom,to:rangeTo,by_day:[] };
  const branch=BRANCHES[branchId]?branchId:"",clause=hours.map(()=>`(strftime('%w',datetime(created_at,'-3 hours'))=? AND time(datetime(created_at,'-3 hours'))>=?)`).join(" OR "),bindings=[...hours.flatMap(row=>[String(row.day),row.open]),...(branch?[branch]:[])];
  const rows=(await env.DB.prepare(`SELECT visited_on,COUNT(*) AS visits FROM site_visits WHERE (${clause})${branch?" AND branch_id=?":""} GROUP BY visited_on ORDER BY visited_on DESC`).bind(...bindings).all()).results.map(row=>({visited_on:row.visited_on,visits:int(row.visits)}));
  return { today:rows.find(row=>row.visited_on===local.date)?.visits||0,total:rows.reduce((sum,row)=>sum+row.visits,0),period:rows.filter(row=>row.visited_on>=rangeFrom&&row.visited_on<=rangeTo).reduce((sum,row)=>sum+row.visits,0),from:rangeFrom,to:rangeTo,by_day:rows.filter(row=>row.visited_on>=rangeFrom&&row.visited_on<=rangeTo) };
}

// Métricas de visita não podem impedir o proprietário de gerenciar pedidos.
async function safeVisitSummary(env, from, to, branchId = "") {
  const local=brazilCalendar(),rangeFrom=/^\d{4}-\d{2}-\d{2}$/.test(from||"")?from:`${local.date.slice(0,7)}-01`,rangeTo=/^\d{4}-\d{2}-\d{2}$/.test(to||"")?to:local.date;
  try { return await visitSummary(env,from,to,branchId); }
  catch (error) { console.error("Falha não crítica nas métricas de visita",error); return {today:0,total:0,period:0,from:rangeFrom,to:rangeTo,by_day:[]}; }
}

async function orderManagementReport(env,url) {
  const local=brazilCalendar(),from=/^\d{4}-\d{2}-\d{2}$/.test(url.searchParams.get("from")||"")?url.searchParams.get("from"):local.date,to=/^\d{4}-\d{2}-\d{2}$/.test(url.searchParams.get("to")||"")?url.searchParams.get("to"):local.date;
  const branchId=BRANCHES[url.searchParams.get("branch")]?url.searchParams.get("branch"):"",filter=branchId?" AND branch_id=?":"",orderParams=branchId?[from,to,branchId]:[from,to];
  const orders = (await env.DB.prepare(`SELECT id,branch_id,channel,customer_name,phone,order_type,city,neighborhood,payment_method,payment_status,status,total_cents,created_at FROM orders WHERE date(datetime(created_at,'-3 hours')) BETWEEN ? AND ?${filter} ORDER BY datetime(created_at) DESC`).bind(...orderParams).all()).results;
  const products = (await env.DB.prepare(`SELECT oi.product_name,SUM(oi.quantity) AS quantity,SUM(oi.quantity*oi.unit_price_cents) AS total_cents FROM order_items oi JOIN orders o ON o.id=oi.order_id WHERE o.status!='cancelado' AND date(datetime(o.created_at,'-3 hours')) BETWEEN ? AND ?${branchId?" AND o.branch_id=?":""} GROUP BY oi.product_name ORDER BY quantity DESC,total_cents DESC LIMIT 10`).bind(...orderParams).all()).results;
  const neighborhoods = (await env.DB.prepare(`SELECT neighborhood,city,COUNT(*) AS order_count,SUM(total_cents) AS total_cents FROM orders WHERE status!='cancelado' AND order_type='delivery' AND TRIM(COALESCE(neighborhood,''))!='' AND date(datetime(created_at,'-3 hours')) BETWEEN ? AND ?${filter} GROUP BY city,neighborhood ORDER BY order_count DESC,total_cents DESC LIMIT 10`).bind(...orderParams).all()).results;
  const summary = orders.reduce((result,order) => {
    result.total_orders++;
    if (order.status === "cancelado") result.cancelled_orders++;
    else result.revenue_cents += int(order.total_cents);
    return result;
  }, { total_orders:0,cancelled_orders:0,revenue_cents:0 });
  return { from,to,branch_id:branchId,orders,products,neighborhoods,summary,visits:await safeVisitSummary(env,from,to,branchId) };
}

async function tableBoard(env) {
  const settings = await env.DB.prepare(`SELECT table_count FROM settings WHERE id=1`).first();
  const occupied = (await env.DB.prepare(`SELECT table_number,id,status,customer_name,created_at,table_name FROM orders WHERE table_number IS NOT NULL AND status NOT IN ('concluido','cancelado') ORDER BY table_number`).all()).results;
  const maxActive = occupied.reduce((max, order) => Math.max(max, int(order.table_number)), 0);
  const count = Math.max(0, Math.min(200, Math.max(int(settings?.table_count), maxActive)));
  const byNumber = new Map(occupied.map(order => [int(order.table_number), order]));
  const openTableCount=Math.min(10,count);
  const availableCount=Math.max(0,count-openTableCount-occupied.filter(order=>int(order.table_number)>openTableCount).length);
  return { table_count: count, open_table_count:openTableCount, occupied_count: occupied.length, available_count: availableCount, tables: Array.from({ length: count }, (_, index) => {
    const number = index + 1, order = byNumber.get(number);
    return order ? { number, occupied: true, open_slot:number<=openTableCount, order_id: order.id, status: order.status, customer_name: order.customer_name, created_at: order.created_at, table_name: order.table_name || "" } : { number, occupied: false, open_slot:number<=openTableCount };
  }) };
}

async function updateOrderItems(env, orderId, body) {
  const order = await env.DB.prepare(`SELECT * FROM orders WHERE id=?`).bind(orderId).first();
  if (!order) throw new Error("Pedido não encontrado.");
  if (order.status === "cancelado") throw new Error("Não é possível editar um pedido cancelado.");
  const splitRows=(await env.DB.prepare(`SELECT id,items_json,total_cents FROM order_bill_splits WHERE order_id=? ORDER BY id`).bind(orderId).all()).results||[];
  let items = Array.isArray(body?.items) && body.items.length ? await normalizeOrderItems(env.DB, body.items) : [];
  if (Array.isArray(body?.self_service_items)) {
    const settings = await env.DB.prepare(`SELECT self_service_price_per_kg_cents FROM settings WHERE id=1`).first();
    const weighted = await counterOrderItems(env, { items:[], self_service_items:body.self_service_items }, settings);
    items = [...items,...weighted.items];
  }
  // Pesagens existentes não são editáveis no seletor de produtos; preserve-as
  // tanto nas edições comuns quanto quando uma nova pesagem é adicionada.
  const identified = (await env.DB.prepare(splitRows.length?`SELECT oi.* FROM order_items oi WHERE oi.order_id=? ORDER BY oi.id`:`SELECT oi.* FROM order_items oi JOIN table_item_labels tl ON tl.order_item_id=oi.id WHERE oi.order_id=? ORDER BY oi.id`).bind(orderId).all()).results||[];
  for (const original of identified.filter(item=>item.product_id)) {
    const match=items.find(item=>item.product_id===original.product_id && item.quantity>0 && item.notes===(original.notes||"") && JSON.stringify(item.complements)===JSON.stringify(parseJson(original.complements_json,[])));
    if(!match||match.quantity<int(original.quantity))throw new Error("Não foi possível preservar os itens identificados. Use o menu do item para editá-los ou excluí-los.");
    match.quantity-=int(original.quantity);
  }
  items=items.filter(item=>item.quantity>0);
  const existing = (await env.DB.prepare(`SELECT oi.product_name,oi.quantity,oi.unit_price_cents,oi.complements_json,oi.notes FROM order_items oi LEFT JOIN table_item_labels tl ON tl.order_item_id=oi.id WHERE oi.order_id=? AND oi.product_id IS NULL AND tl.order_item_id IS NULL ORDER BY oi.id`).bind(orderId).all()).results||[];
  for (const item of splitRows.length?[]:existing) {
    let complements=[];try{complements=JSON.parse(item.complements_json||"[]")}catch{}
    items.push({product_id:null,product_name:item.product_name,quantity:item.quantity,unit_price_cents:item.unit_price_cents,complements,notes:item.notes||""});
  }
  const oldItems=(await env.DB.prepare(`SELECT * FROM order_items WHERE order_id=? ORDER BY id`).bind(orderId).all()).results||[];
  const previousMilk=new Map();
  const milkKey=item=>JSON.stringify([int(item.product_id),item.product_name,clean(item.notes,300),typeof item.complements_json==='string'?JSON.stringify(parseJson(item.complements_json,[])):JSON.stringify(item.complements||[])]);
  for(const item of oldItems.filter(item=>isMilkshakeName(item.product_name))){const key=milkKey(item);previousMilk.set(key,(previousMilk.get(key)||0)+int(item.quantity))}
  const newMilk=[];
  for(const item of [...items,...identified].filter(item=>isMilkshakeName(item.product_name))){const key=milkKey(item),previous=previousMilk.get(key)||0,quantity=int(item.quantity),used=Math.min(previous,quantity);previousMilk.set(key,previous-used);if(quantity>used)newMilk.push({...item,quantity:quantity-used,complements_json:typeof item.complements_json==='string'?item.complements_json:JSON.stringify(item.complements||[])})}
  const subtotal = items.reduce((sum,item) => sum + item.quantity * item.unit_price_cents, 0)+identified.reduce((sum,item)=>sum+int(item.quantity)*int(item.unit_price_cents),0);
  const waiterFee = order.waiter_fee_cents && order.subtotal_cents ? Math.round(subtotal * order.waiter_fee_cents / order.subtotal_cents) : 0;
  const partialPaid=await env.DB.prepare(`SELECT COALESCE(SUM(amount_cents),0) AS total,COALESCE(MAX(discount_cents),0) AS discount FROM order_partial_payments WHERE order_id=? AND voided_at IS NULL`).bind(orderId).first();
  if(subtotal+waiterFee+int(order.delivery_fee_cents)<int(partialPaid?.total)+int(partialPaid?.discount))throw new Error("O total não pode ficar menor que os pagamentos já recebidos.");
  const labelIds=splitRows.length?((await env.DB.prepare(`SELECT oi.id FROM order_items oi JOIN table_item_labels tl ON tl.order_item_id=oi.id WHERE oi.order_id=? ORDER BY oi.id`).bind(orderId).all()).results||[]).map(item=>item.id).join(","):identified.map(item=>item.id).join(",");
  const statements = [
    env.DB.prepare(`INSERT INTO table_item_mutation_guard(valid) SELECT CASE WHEN EXISTS (
      SELECT 1 FROM orders WHERE id=? AND subtotal_cents=? AND total_cents=?
      AND (SELECT COUNT(*) FROM order_bill_splits WHERE order_id=orders.id)=json_array_length(?)
      AND NOT EXISTS(SELECT 1 FROM json_each(?) j WHERE NOT EXISTS(SELECT 1 FROM order_bill_splits s WHERE s.order_id=orders.id AND s.id=json_extract(j.value,'$.id') AND s.items_json=json_extract(j.value,'$.items_json') AND s.total_cents=json_extract(j.value,'$.total_cents')))
      AND COALESCE((SELECT SUM(amount_cents)+COALESCE(MAX(discount_cents),0) FROM order_partial_payments WHERE order_id=orders.id AND voided_at IS NULL),0)<=?
    ) AND COALESCE((SELECT group_concat(id,',') FROM (
      SELECT oi.id FROM order_items oi JOIN table_item_labels tl ON tl.order_item_id=oi.id WHERE oi.order_id=? ORDER BY oi.id
    )),'')=? THEN 1 ELSE 0 END`).bind(orderId,order.subtotal_cents,order.total_cents,JSON.stringify(splitRows),JSON.stringify(splitRows),subtotal+waiterFee+int(order.delivery_fee_cents),orderId,labelIds),
    env.DB.prepare(`DELETE FROM table_item_mutation_guard`),
    env.DB.prepare(`DELETE FROM order_items WHERE order_id=? AND id NOT IN (SELECT value FROM json_each(?))`).bind(orderId,JSON.stringify(identified.map(item=>item.id)))
  ];
  for (const item of items) statements.push(env.DB.prepare(`INSERT INTO order_items (order_id,product_id,product_name,quantity,unit_price_cents,complements_json,notes) VALUES (?,?,?,?,?,?,?)`).bind(orderId,item.product_id,item.product_name,item.quantity,item.unit_price_cents,JSON.stringify(item.complements),item.notes));
  statements.push(env.DB.prepare(`UPDATE orders SET subtotal_cents=?,waiter_fee_cents=?,total_cents=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(subtotal,waiterFee,subtotal+waiterFee+(order.delivery_fee_cents||0),orderId));
  statements.push(auditStatement(env.DB,"order_edited","order",orderId,`Itens do pedido ${orderId} alterados`,{ previous_total_cents:order.total_cents,total_cents:subtotal+waiterFee+(order.delivery_fee_cents||0),item_count:items.reduce((sum,item)=>sum+item.quantity,0)+identified.reduce((sum,item)=>sum+int(item.quantity),0) }));
  if(order.channel==='counter'){
    const savedBatch=await env.DB.prepare(`SELECT printed_items_json FROM milkshake_print_batches WHERE order_id=?`).bind(orderId).first();
    const printed=savedBatch?parseJson(savedBatch.printed_items_json,[]):oldItems.filter(item=>isMilkshakeName(item.product_name));
    const currentMilk=[...items,...identified].filter(item=>isMilkshakeName(item.product_name));
    if(body?.defer_milkshake_print===true){
      statements.push(env.DB.prepare(`INSERT OR IGNORE INTO milkshake_print_batches(order_id,printed_items_json) VALUES(?,?)`).bind(orderId,JSON.stringify(printed)));
    }else{
      const counts=new Map();for(const item of printed){const key=milkKey(item);counts.set(key,(counts.get(key)||0)+int(item.quantity))}
      const pending=[];for(const item of currentMilk){const key=milkKey(item),qty=int(item.quantity),used=Math.min(qty,counts.get(key)||0);counts.set(key,(counts.get(key)||0)-used);if(qty>used)pending.push({...item,quantity:qty-used})}
      if(pending.length){const printSettings=await env.DB.prepare(`SELECT auto_print_enabled,reception_printer,kitchen_printer,print_copies FROM settings WHERE id=1`).first();addMilkshakePrintJobs(env,statements,orderId,printSettings,pending)}
      statements.push(env.DB.prepare(`INSERT INTO milkshake_print_batches(order_id,printed_items_json) VALUES(?,?) ON CONFLICT(order_id) DO UPDATE SET printed_items_json=excluded.printed_items_json`).bind(orderId,JSON.stringify(currentMilk)));
    }
  }
  try { await env.DB.batch(statements); }
  catch(error) {
    if(String(error.message).includes("CHECK constraint failed"))throw new Error("A comanda foi alterada. Atualize e tente novamente.");
    throw error;
  }
  return { ok:true, subtotal_cents:subtotal, delivery_fee_cents:order.delivery_fee_cents||0, waiter_fee_cents:waiterFee, total_cents:subtotal+waiterFee+(order.delivery_fee_cents||0) };
}

async function updateOrderDetails(env, orderId, body) {
  const order = await env.DB.prepare(`SELECT * FROM orders WHERE id=?`).bind(orderId).first();
  if (!order) throw new Error("Pedido não encontrado.");
  if (order.status === "cancelado") throw new Error("Não é possível editar um pedido cancelado.");
  if(await env.DB.prepare(`SELECT id FROM order_partial_payments WHERE order_id=? AND voided_at IS NULL LIMIT 1`).bind(orderId).first())throw new Error("A comanda possui pagamentos parciais. Os dados financeiros não podem ser alterados.");
  const settings = await env.DB.prepare(`SELECT * FROM settings WHERE id=1`).first();
  const requestedType = clean(body?.order_type,20);
  const orderType = ["delivery","pickup","dine_in"].includes(requestedType) ? requestedType : order.order_type;
  const delivery = orderType === "delivery";
  const city = delivery ? clean(body?.city,80) : "";
  const neighborhood = delivery ? clean(body?.neighborhood,120) : "";
  const street = delivery ? clean(body?.street,160) : "";
  const houseNumber = delivery ? clean(body?.house_number,20) : "";
  const block = delivery ? clean(body?.block,40) : "";
  const referencePoint = delivery ? clean(body?.reference_point,160) : "";
  const complement = delivery ? clean(body?.complement,120) : "";
  const mapsUrl = delivery ? (safeMapsUrl(body?.maps_url) || "") : "";
  const address = delivery ? `${street}, ${houseNumber}${block?` - Bloco ${block}`:""} - ${neighborhood}, ${city}${referencePoint?`. Referência: ${referencePoint}`:""}${complement?`. Complemento: ${complement}`:""}` : "";
  const deliveryFee = delivery ? deliveryFeeFor(settings,city,neighborhood) : 0;
  const payment = paymentMethod(body?.payment_method ?? order.payment_method);
  const total = Math.max(0,int(order.subtotal_cents)) + Math.max(0,int(order.waiter_fee_cents)) + deliveryFee;
  await env.DB.batch([
    env.DB.prepare(`UPDATE orders SET order_type=?,address=?,city=?,neighborhood=?,street=?,house_number=?,block=?,reference_point=?,complement=?,maps_url=?,payment_method=?,delivery_fee_cents=?,total_cents=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(orderType,address,city,neighborhood,street,houseNumber,block,referencePoint,complement,mapsUrl,payment,deliveryFee,total,orderId),
    env.DB.prepare(`DELETE FROM order_payments WHERE order_id=?`).bind(orderId),
    auditStatement(env.DB,"order_details_edited","order",orderId,`Dados do pedido ${orderId} alterados`,{ order_type:orderType,city,neighborhood,payment_method:payment,delivery_fee_cents:deliveryFee,total_cents:total })
  ]);
  return { ok:true, order_type:orderType, payment_method:payment, delivery_fee_cents:deliveryFee, total_cents:total };
}

async function saveProductImage(env, file) {
  if (!file || typeof file.arrayBuffer !== "function" || !file.size) return null;
  if (!env.MEDIA) throw new Error("O armazenamento de imagens ainda não está configurado.");
  if (file.size > 3 * 1024 * 1024) throw new Error("A imagem deve ter no máximo 3 MB.");
  const allowed = { "image/jpeg":"jpg", "image/png":"png", "image/webp":"webp" };
  const extension = allowed[file.type];
  if (!extension) throw new Error("Use uma imagem JPG, PNG ou WebP.");
  const key = `products/${crypto.randomUUID()}.${extension}`;
  await env.MEDIA.put(key, await file.arrayBuffer(), { httpMetadata:{ contentType:file.type, cacheControl:"public, max-age=31536000, immutable" } });
  return `/uploads/${key}`;
}

async function productInput(request, env, current = null) {
  const type = request.headers.get("content-type") || "";
  let body;
  if (type.includes("multipart/form-data")) {
    const form = await request.formData();
    body = Object.fromEntries(form.entries());
    const uploaded = await saveProductImage(env, form.get("image"));
    if (uploaded) body.image_url = uploaded;
  } else body = await readJson(request) || {};
  return {
    name: clean(body.name, 120) || current?.name || "",
    description: body.description == null ? (current?.description || "") : clean(body.description, 500),
    category: clean(body.category, 80) || current?.category || "Outros",
    price_cents: body.price_cents == null ? (current?.price_cents ?? 0) : Math.max(0, int(body.price_cents)),
    old_price_cents: body.old_price_cents == null ? (current?.old_price_cents ?? null) : (int(body.old_price_cents)>0?int(body.old_price_cents):null),
    image_url: clean(body.image_url, 500) || current?.image_url || "/brand-placeholder.svg",
    is_available: body.is_available == null ? (current?.is_available ?? 1) : (bool(body.is_available) ? 1 : 0),
    is_featured: body.is_featured == null ? (current?.is_featured ?? 0) : (bool(body.is_featured) ? 1 : 0),
    is_promo: body.is_promo == null ? (current?.is_promo ?? 0) : (bool(body.is_promo) ? 1 : 0),
    complements_json: body.complements_json == null ? (current?.complements_json || "[]") : JSON.stringify(cleanComplements(body.complements_json)),
    enable_acai_complements: body.enable_acai_complements == null ? (current?.enable_acai_complements ?? 0) : (bool(body.enable_acai_complements)?1:0),
    enable_acai_extras: body.enable_acai_extras == null ? (current?.enable_acai_extras ?? 0) : (bool(body.enable_acai_extras)?1:0),
    enable_flavors: body.enable_flavors == null ? (current?.enable_flavors ?? 0) : (bool(body.enable_flavors)?1:0),
    flavors_json: body.flavors_json == null ? (current?.flavors_json || "[]") : JSON.stringify(cleanFlavors(body.flavors_json)),
    selected_complement_ids_json: body.selected_complement_ids_json == null ? (current?.selected_complement_ids_json || "[]") : JSON.stringify([...new Set((Array.isArray(body.selected_complement_ids_json)?body.selected_complement_ids_json:parseJson(body.selected_complement_ids_json,[])).map(value=>int(value)).filter(value=>value>0))].slice(0,100))
  };
}

async function revenueReport(env, url, branchId = "") {
  const now = new Date();
  const today = now.toLocaleDateString("en-CA", { timeZone:"America/Sao_Paulo" });
  const monthStart = `${today.slice(0,7)}-01`;
  const from = /^\d{4}-\d{2}-\d{2}$/.test(url.searchParams.get("from") || "") ? url.searchParams.get("from") : monthStart;
  const to = /^\d{4}-\d{2}-\d{2}$/.test(url.searchParams.get("to") || "") ? url.searchParams.get("to") : today;
  const branchFilter=BRANCHES[branchId]?" AND branch_id=?":"",params=BRANCHES[branchId]?[from,to,branchId]:[from,to];
  const rows = (await env.DB.prepare(`SELECT id,payment_method,channel,total_cents,waiter_fee_cents,created_at FROM orders WHERE status != 'cancelado' AND date(datetime(created_at,'-3 hours')) BETWEEN ? AND ?${branchFilter} ORDER BY datetime(created_at) DESC`).bind(...params).all()).results;
  const byPayment = { dinheiro:0, pix:0, credito:0, debito:0 };
  const byChannel = { online:0, counter:0 };
  let total = 0, waiterFees = 0;
  for (const row of rows) {
    total += row.total_cents || 0;
    waiterFees += row.waiter_fee_cents || 0;
    if (row.payment_method !== "misto") byPayment[paymentMethod(row.payment_method)] += row.total_cents || 0;
    byChannel[row.channel === "online" ? "online" : "counter"] += row.total_cents || 0;
  }
  const splitPayments = (await env.DB.prepare(`SELECT p.method,p.amount_cents FROM order_payments p JOIN orders o ON o.id=p.order_id WHERE o.status != 'cancelado' AND o.payment_method='misto' AND date(datetime(o.created_at,'-3 hours')) BETWEEN ? AND ?${BRANCHES[branchId]?" AND o.branch_id=?":""}`).bind(...params).all()).results;
  for (const payment of splitPayments) byPayment[paymentMethod(payment.method)] += payment.amount_cents || 0;
  const visits=await safeVisitSummary(env,from,to,branchId);
  return { from, to, total_cents:total, waiter_fee_cents:waiterFees, order_count:rows.length, average_cents:rows.length?Math.round(total/rows.length):0, visit_count:visits.period,visits_by_day:visits.by_day,by_payment:byPayment, by_channel:byChannel };
}

function isMilkshakeName(name) { return /milk\s?-?shake|^milk\b/i.test(String(name || "")); }
function addMilkshakePrintJobs(env,statements,orderId,settings,items){
  const milk=items.filter(item=>isMilkshakeName(item.product_name)).map(item=>({...item,complements_json:typeof item.complements_json==='string'?item.complements_json:JSON.stringify(item.complements||[])}));
  if(!milk.length||!settings?.auto_print_enabled||!(clean(settings.kitchen_printer,120)||clean(settings.reception_printer,120)))return;
  for(let copy=0,copies=Math.max(1,Math.min(5,int(settings.print_copies,1)));copy<copies;copy++)statements.push(env.DB.prepare(`INSERT INTO print_jobs (order_id,target,status,items_snapshot_json) VALUES (?,'prep','pending',?)`).bind(orderId,JSON.stringify(milk)));
}

function bridgeInstaller(settings, siteOrigin) {
  const connector = bridgeScript(settings, siteOrigin), bytes = new TextEncoder().encode(connector);
  let bin = "";
  for (let i = 0; i < bytes.length; i += 8192) bin += String.fromCharCode(...bytes.subarray(i, i + 8192));
  const payload = btoa(bin).replace(/.{1,76}/g, "$&\r\n").trimEnd();
  const psLines = [
    "$ErrorActionPreference = 'Stop'",
    "$dir = Join-Path $env:LOCALAPPDATA 'AcailandiaImpressora'",
    "New-Item -ItemType Directory -Force -Path $dir | Out-Null",
    "$ps1 = Join-Path $dir 'conector-impressao.ps1'",
    "Get-CimInstance Win32_Process -Filter \"Name='powershell.exe'\" | Where-Object { $_.CommandLine -like '*AcailandiaImpressora*conector-impressao.ps1*' } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }",
    "Start-Sleep -Seconds 1",
    "$b64 = @'",
    payload,
    "'@",
    "$bytes = [Convert]::FromBase64String(($b64 -replace '\\s', ''))",
    "$bom = [byte[]](0xEF, 0xBB, 0xBF)",
    "[IO.File]::WriteAllBytes($ps1, [byte[]]($bom + $bytes))",
    "$vbs = Join-Path $dir 'iniciar-oculto.vbs'",
    "$vbsText = 'CreateObject(\"WScript.Shell\").Run \"powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File \"\"' + $ps1 + '\"\"\", 0, False'",
    "[IO.File]::WriteAllText($vbs, $vbsText, [Text.Encoding]::Unicode)",
    "$startup = [Environment]::GetFolderPath('Startup')",
    "$shell = New-Object -ComObject WScript.Shell",
    "$link = $shell.CreateShortcut((Join-Path $startup 'Impressora Acailandia.lnk'))",
    "$link.TargetPath = Join-Path $env:WINDIR 'System32\\wscript.exe'",
    "$link.Arguments = '\"' + $vbs + '\"'",
    "$link.WorkingDirectory = $dir",
    "$link.WindowStyle = 7",
    "$link.Save()",
    "Start-Process -FilePath (Join-Path $env:WINDIR 'System32\\wscript.exe') -ArgumentList ('\"' + $vbs + '\"')",
    "Write-Host ''",
    "Write-Host 'Instalado com sucesso.' -ForegroundColor Green",
    "Write-Host 'O conector ja esta rodando em segundo plano (oculto) e vai iniciar sozinho quando o Windows ligar.'",
    "Write-Host ('Pasta: ' + $dir)",
  ];
  const batLines = [
    "@echo off",
    "title Instalador da impressora Acailandia",
    "echo Instalando o conector de impressao...",
    "powershell -NoProfile -ExecutionPolicy Bypass -Command \"$s=[IO.File]::ReadAllText('%~f0',[Text.Encoding]::UTF8);$i=$s.IndexOf('#PS1'+'START');Invoke-Expression $s.Substring($i)\"",
    "echo.",
    "pause",
    "exit /b",
    "#PS1START",
    ...psLines,
    "",
  ];
  return batLines.join("\r\n");
}

function ticketText(order, items, target, settings) {
  const typeLabel=order.order_type === "delivery" ? "Entrega/Delivery" : order.order_type === "dine_in" ? "Consumir no local" : "Retirada";
  const isCustomerReceipt=target==="customer",isPrep=target==="prep"||(target==="reception"&&order.channel==="counter"&&Boolean(order.table_number));
  if(isCustomerReceipt||isPrep){
    const createdAt=new Date(`${String(order.created_at).replace(" ","T")}Z`),elapsedMinutes=Number.isNaN(createdAt.getTime())?0:Math.max(0,Math.floor((Date.now()-createdAt.getTime())/60000)),people=Math.max(1,int(order.notes?.match(/Pessoas:\s*(\d+)/)?.[1],1)),attendant=order.notes?.match(/Atendente:\s*([^•]+)/)?.[1]?.trim(),amount=cents=>`R$ ${(Math.max(0,int(cents))/100).toFixed(2).replace(".",",")}`,line="--------------------------------",sao={timeZone:"America/Sao_Paulo"},title=order.table_number?`*** MESA ${String(order.table_number).padStart(2,"0")} ***`:"*** BALCÃO ***",orderDate=Number.isNaN(createdAt.getTime())?"":createdAt.toLocaleString("pt-BR",sao),shownItems=target==="prep"?items.filter(item=>isMilkshakeName(item.product_name)):items,lines=[];
    const itemName=item=>{const weight=item.notes?.match(/Peso:\s*([\d.,]+)\s*g/i);return weight?`${(Number(weight[1].replace(",","."))/1000).toFixed(3).replace(".",",")} ACAI NO KG`:`${item.quantity} ${String(item.product_name||"").toUpperCase()}${item.product_id?` (Cód.: ${item.product_id})`:""}`};
    const detailLines=item=>{const rows=[];for(const option of parseJson(item.complements_json,[]))rows.push(`  - ${option.group_id==="flavor_extra"?"EXTRA ":""}${String(option.name||"").toUpperCase()}${(option.quantity||1)>1?` x${option.quantity}`:""}`);if(item.notes&&!/Peso:/i.test(item.notes))rows.push(`  OBS: ${item.notes}`);return rows};
    lines.push(...(isCustomerReceipt?[]:[settings.store_name||"Açailandia PE"]),title,isCustomerReceipt?`+++ Pedido Nº: ${order.id} +++`:`Pedido Nº: ${order.id}`,isCustomerReceipt?`+++ ${orderDate} +++`:orderDate);
    const wrap32=(label,text)=>{const out=[];let cur="";for(let word of `${label}${String(text).trim()}`.split(/\s+/)){while(word.length>32){if(cur){out.push(cur);cur=""}out.push(word.slice(0,32));word=word.slice(32)}if(!cur)cur=word;else if((cur+" "+word).length<=32)cur+=" "+word;else{out.push(cur);cur=word}}if(cur)out.push(cur);return out};
    const customerLabel=String(order.customer_name||"").trim(),hasCustomer=customerLabel&&!/^(mesa\s*\d*|balc[aã]o|cliente)$/i.test(customerLabel);
    if(order.table_name)lines.push(...wrap32("Local: ",String(order.table_name).toUpperCase()));
    if(hasCustomer)lines.push(...wrap32("Cliente: ",customerLabel.toUpperCase()));
    lines.push("","*** ITENS DO PEDIDO ***",line);
    shownItems.forEach(item=>{
      const name=itemName(item);
      if(isCustomerReceipt){
        const price=amount(item.quantity*item.unit_price_cents);
        if(name.length<=21)lines.push(name.padEnd(22)+price.padStart(10));else lines.push(name,price.padStart(32));
        lines.push(...detailLines(item),line);
      }else{
        lines.push(name,...detailLines(item),"",line);
      }
    });
    if(isCustomerReceipt){
      if(order.delivery_fee_cents||order.waiter_fee_cents)lines.push(`Subtotal: ${amount(order.subtotal_cents||order.total_cents-order.waiter_fee_cents)}`);
      if(order.delivery_fee_cents)lines.push(`Taxa entrega: ${amount(order.delivery_fee_cents)}`);
      if(order.waiter_fee_cents)lines.push(`Serviço: ${amount(order.waiter_fee_cents)}`);
      lines.push("Total".padEnd(22)+amount(order.total_cents).padStart(10),`+++ Qtd de pessoas: ${people} +++`,`+++ Valor por pessoa: ${amount(Math.round(order.total_cents/people))} +++`,"","+++ NÃO É DOCUMENTO FISCAL +++");
    }else{
      const now=new Date();
      
    }
    return lines.join("\r\n");
  }
  const amount=cents=>`R$ ${(Math.max(0,int(cents))/100).toFixed(2).replace(".",",")}`,line="--------------------------------",row=(label,value)=>label.length<=21?label.padEnd(22)+value.padStart(10):`${label}\r\n${value.padStart(32)}`;
  const createdAt=new Date(`${String(order.created_at).replace(" ","T")}Z`),orderDate=Number.isNaN(createdAt.getTime())?"":createdAt.toLocaleString("pt-BR",{timeZone:"America/Sao_Paulo"});
  const lines=[`*** Pedido Nº ${order.id} ***`,orderDate?`+++ ${orderDate} +++`:"",""];
  lines.push(`Cliente: ${order.customer_name || "Cliente"}`);
  if (order.phone) lines.push(`Telefone: ${order.phone}`);
  if (order.order_type === "dine_in" && order.table_number) lines.push(`Mesa: ${order.table_number}`);
  if (order.order_type === "delivery") {
    lines.push("","ENDEREÇO PARA ENTREGA:");
    if (order.city) {
      lines.push(`${order.street||""}, ${order.house_number||""}`);
      const comp=[order.block?`Bloco ${order.block}`:"",order.complement||""].filter(Boolean).join(" ");
      if (comp) lines.push(`Comp: ${comp}`);
      if (order.reference_point) lines.push(`Ref: ${order.reference_point}`);
      lines.push(`${order.neighborhood||""} - ${order.city}`);
    } else if (order.address) lines.push(order.address);
  } else lines.push(`Tipo: ${typeLabel}`);
  lines.push("","*** ITENS DO PEDIDO ***",line);
  for (const item of items) {
    const weight=item.notes?.match(/Peso:\s*([\d.,]+)\s*g/i),name=weight?`${(Number(weight[1].replace(",","."))/1000).toFixed(3).replace(".",",")} ACAI NO KG`:`${item.quantity} ${String(item.product_name||"").toUpperCase()}`;
    lines.push(target==="kitchen"?name:row(name,amount(item.quantity*item.unit_price_cents)));
    for (const option of parseJson(item.complements_json, [])) lines.push(`  - ${option.group_id==="flavor_extra"?"EXTRA ":""}${String(option.name||"").toUpperCase()}${(option.quantity||1)>1?` x${option.quantity}`:""}`);
    if (item.notes&&!/Peso:/i.test(item.notes)) lines.push(`  OBS: ${item.notes}`);
    lines.push(line);
  }
  if (order.notes) lines.push(`OBS: ${order.notes}`,line);
  if (target === "reception") {
    lines.push("Quantidade de itens".padEnd(22)+String(items.reduce((sum,item)=>sum+int(item.quantity),0)).padStart(10));
    lines.push("Subtotal".padEnd(22)+amount(order.subtotal_cents||order.total_cents-order.waiter_fee_cents).padStart(10));
    if (order.delivery_fee_cents) lines.push("Taxa de entrega".padEnd(22)+amount(order.delivery_fee_cents).padStart(10));
    if (order.waiter_fee_cents) lines.push("Serviço".padEnd(22)+amount(order.waiter_fee_cents).padStart(10));
    lines.push("Total".padEnd(22)+amount(order.total_cents).padStart(10),"","====================","FORMAS DE PAGAMENTO",row(`${paymentLabel(order.payment_method)} (${order.payment_status==="pago"?"PAGO":"A RECEBER"})`,amount(order.total_cents)));
  }
  lines.push("","+++ NÃO É DOCUMENTO FISCAL +++","","");
  return lines.join("\r\n");
}

async function printBridgeAuthorized(request, env) {
  const settings = await env.DB.prepare(`SELECT print_bridge_key FROM settings WHERE id=1`).first();
  const supplied = request.headers.get("x-print-key") || "";
  return Boolean(settings?.print_bridge_key && supplied.length >= 16 && supplied === settings.print_bridge_key);
}

async function listPrintJobs(env) {
  const settings = await env.DB.prepare(`SELECT * FROM settings WHERE id=1`).first();
  const jobs = (await env.DB.prepare(`SELECT * FROM print_jobs WHERE status IN ('pending','failed') OR (status='processing' AND datetime(updated_at) < datetime('now','-5 minutes')) ORDER BY id LIMIT 10`).all()).results;
  const result = [];
  for (const job of jobs) {
    const order = await env.DB.prepare(`SELECT * FROM orders WHERE id=?`).bind(job.order_id).first();
    const items = job.items_snapshot_json ? parseJson(job.items_snapshot_json,[]) : (await env.DB.prepare(`SELECT * FROM order_items WHERE order_id=? ORDER BY id`).bind(job.order_id).all()).results;
    if (order) result.push({ id:job.id, order_id:job.order_id, target:job.target, printer_name:job.target === "kitchen" ? settings.kitchen_printer : job.target === "prep" ? (settings.kitchen_printer||settings.reception_printer) : settings.reception_printer, ticket:ticketText(order,items,job.target,settings) });
  }
  if (jobs.length) await env.DB.batch(jobs.map(job=>env.DB.prepare(`UPDATE print_jobs SET status='processing',updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(job.id)));
  return result;
}

function ps(value) { return String(value || "").replace(/'/g,"''"); }
function bridgeScript(settings, siteOrigin) {
  return [
    "# Conector gratuito de impressão - Açailandia PE",
    "# Comanda térmica em bobina de 100 mm. A impressora corta ao fim de cada pedido.",
    `$Site = '${ps(siteOrigin)}'`,
    `$Chave = '${ps(settings.print_bridge_key)}'`,
    `$ImpressoraCaixa = '${ps(settings.reception_printer)}'`,
    `$ImpressoraCozinha = '${ps(settings.kitchen_printer)}'`,
    `$Headers = @{ 'X-Print-Key' = $Chave }`,
    "Add-Type -AssemblyName System.Drawing",
    "function Get-TicketLines {",
    "  param([string]$Conteudo)",
    "  $Resultado = New-Object System.Collections.Generic.List[string]",
    "  foreach ($TextoOriginal in ($Conteudo -split \"`r?`n\")) {",
    "    $Texto = $TextoOriginal.TrimEnd()",
    "    if ($Texto.Length -eq 0) { $Resultado.Add(\"\"); continue }",
    "    # Fonte ampliada para leitura rápida. Limita cada linha para caber nos 100 mm.",
    "    while ($Texto.Length -gt 36) {",
    "      $Corte = $Texto.LastIndexOf(\" \",36)",
    "      if ($Corte -lt 1) { $Corte = 36 }",
    "      $Resultado.Add($Texto.Substring(0,$Corte).TrimEnd())",
    "      $Texto = $Texto.Substring($Corte).TrimStart()",
    "    }",
    "    $Resultado.Add($Texto)",
    "  }",
    "  return $Resultado.ToArray()",
    "}",
    "function Print-Ticket {",
    "  param([string]$Conteudo,[string]$NomeImpressora)",
    "  $Documento = New-Object System.Drawing.Printing.PrintDocument",
    "  $Documento.PrinterSettings.PrinterName = $NomeImpressora",
    "  if (-not $Documento.PrinterSettings.IsValid) { throw \"Impressora não encontrada: ${NomeImpressora}\" }",
    "  $script:JWPrintLines = @(Get-TicketLines $Conteudo)",
    "  # 394 = 100 mm em centésimos de polegada. A altura cresce com o pedido.",
    "  $AlturaPapel = [Math]::Max(560,[Math]::Min(5200,($script:JWPrintLines.Count * 48) + 240))",
    "  $Papel = New-Object System.Drawing.Printing.PaperSize(\"Bobina 100mm\",394,$AlturaPapel)",
    "  $Documento.DefaultPageSettings.PaperSize = $Papel",
    "  $Documento.DefaultPageSettings.Margins = New-Object System.Drawing.Printing.Margins(10,10,8,8)",
    "  $script:JWPrintPosition = 0",
    "  $Documento.add_PrintPage({",
    "    param($Remetente,$Evento)",
    "    $Normal = New-Object System.Drawing.Font(\"Arial\",16)",
    "    $Destaque = New-Object System.Drawing.Font(\"Arial\",19,[System.Drawing.FontStyle]::Bold)",
    "    $Titulo = New-Object System.Drawing.Font(\"Arial\",21,[System.Drawing.FontStyle]::Bold)",
    "    $Esquerda = New-Object System.Drawing.StringFormat",
    "    $Centro = New-Object System.Drawing.StringFormat; $Centro.Alignment = [System.Drawing.StringAlignment]::Center",
    "    $Y = $Evento.MarginBounds.Top",
    "    while ($script:JWPrintPosition -lt $script:JWPrintLines.Count) {",
    "      $Texto = $script:JWPrintLines[$script:JWPrintPosition]",
    "      $Cabecalho = $script:JWPrintPosition -eq 0 -or $Texto -match \"^(\\*\\*\\*|Pedido:|TOTAL:)\"",
    "      $Fonte = if ($script:JWPrintPosition -eq 0) { $Titulo } elseif ($Cabecalho) { $Destaque } else { $Normal }",
    "      $Formato = if ($script:JWPrintPosition -eq 0 -or $Texto -match \"^\\*\\*\\*\") { $Centro } else { $Esquerda }",
    "      $AlturaLinha = $Fonte.GetHeight($Evento.Graphics) + 3",
    "      if (($Y + $AlturaLinha) -gt $Evento.MarginBounds.Bottom) { break }",
    "      $Evento.Graphics.DrawString($Texto,$Fonte,[System.Drawing.Brushes]::Black,$Evento.MarginBounds.Left,$Y,$Formato)",
    "      $Y += $AlturaLinha; $script:JWPrintPosition++",
    "    }",
    "    $Evento.HasMorePages = $script:JWPrintPosition -lt $script:JWPrintLines.Count",
    "    $Normal.Dispose(); $Destaque.Dispose(); $Titulo.Dispose(); $Esquerda.Dispose(); $Centro.Dispose()",
    "  })",
    "  $Documento.Print()",
    "  $Documento.Dispose()",
    "}",
    "Write-Host 'Conector Açailandia PE iniciado. Pressione Ctrl+C para encerrar.'",
    "while ($true) {",
    "  try {",
    "    $Resposta = Invoke-RestMethod -Uri \"$Site/api/print/jobs\" -Headers $Headers -Method Get",
    "    foreach ($Job in $Resposta.jobs) {",
    "      if ($Job.target -eq 'kitchen' -and $ImpressoraCozinha -eq $ImpressoraCaixa) {",
    "        Invoke-RestMethod -Uri \"$Site/api/print/jobs/$($Job.id)\" -Headers $Headers -Method Patch -ContentType 'application/json' -Body '{\"status\":\"printed\"}' | Out-Null",
    "        Write-Host \"Via da cozinha ignorada: $($Job.order_id)\"",
    "        continue",
    "      }",
    "      $Impressora = if ($Job.target -eq 'kitchen') { $ImpressoraCozinha } else { $ImpressoraCaixa }",
    "      try {",
    "        Print-Ticket -Conteudo $Job.ticket -NomeImpressora $Impressora",
    "        Invoke-RestMethod -Uri \"$Site/api/print/jobs/$($Job.id)\" -Headers $Headers -Method Patch -ContentType 'application/json' -Body '{\"status\":\"printed\"}' | Out-Null",
    "        Write-Host \"Impresso: $($Job.order_id) - $($Job.target)\"",
    "      } catch {",
    "        Invoke-RestMethod -Uri \"$Site/api/print/jobs/$($Job.id)\" -Headers $Headers -Method Patch -ContentType 'application/json' -Body '{\"status\":\"failed\"}' | Out-Null",
    "        Write-Warning \"Falha na impressora ${Impressora}: $($_.Exception.Message)\"",
    "      }",
    "    }",
    "  } catch { Write-Warning \"Sem conexão com o site: $($_.Exception.Message)\" }",
    "  Start-Sleep -Seconds 5",
    "}",
    ""
  ].join("\r\n");
}

const SYSTEM_INVOICE_AMOUNT_CENTS=20000;
const INFINITEPAY_HANDLE='wesley-rodrigo-x9i';
function systemInvoicePeriod(now=new Date()){
  const parts=Object.fromEntries(new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit'}).formatToParts(now).filter(x=>x.type!=='literal').map(x=>[x.type,x.value]));
  const year=Number(parts.year),month=Number(parts.month),refYear=month===1?year-1:year,refMonth=month===1?12:month-1;
  const reference=`${refYear}-${String(refMonth).padStart(2,'0')}`,billing=`${year}-${String(month).padStart(2,'0')}`;
  return {reference,available_on:`${billing}-01`,due_on:`${billing}-05`};
}
async function systemInvoiceCurrent(db){
  const p=systemInvoicePeriod(),orderNsu=`acailandia-sistema-${p.reference}`;
  await db.prepare(`INSERT OR IGNORE INTO system_invoices(reference,order_nsu,amount_cents,available_on,due_on) VALUES(?,?,?,?,?)`).bind(p.reference,orderNsu,SYSTEM_INVOICE_AMOUNT_CENTS,p.available_on,p.due_on).run();
  return db.prepare(`SELECT * FROM system_invoices WHERE reference=?`).bind(p.reference).first();
}
async function systemInvoiceWebhook(request,env){
  if(!env.INFINITEPAY_API_KEY)return json({error:'Serviço indisponível.'},503);
  const body=await readJson(request),id=clean(body?.order_nsu,100),slug=clean(body?.invoice_slug,150),transaction=clean(body?.transaction_nsu,150);
  if(!/^acailandia-sistema-\d{4}-\d{2}$/.test(id)||!slug||!transaction)return json({error:'Aviso inválido.'},400);
  const invoice=await env.DB.prepare(`SELECT * FROM system_invoices WHERE order_nsu=?`).bind(id).first();
  if(!invoice)return json({error:'Fatura não encontrada.'},404);
  if(invoice.paid_at)return invoice.transaction_nsu===transaction?json({ok:true}):json({error:'Fatura já paga.'},409);
  let result;try{const r=await fetch('https://api.checkout.infinitepay.io/payment_check',{method:'POST',headers:{'Content-Type':'application/json','X-Api-Key':env.INFINITEPAY_API_KEY},body:JSON.stringify({handle:INFINITEPAY_HANDLE,order_nsu:id,transaction_nsu:transaction,slug})});if(!r.ok)return json({error:'Não foi possível confirmar o pagamento.'},503);result=await r.json()}catch{return json({error:'Não foi possível confirmar o pagamento.'},503)}
  if(result.success!==true||result.paid!==true||Number(result.amount)!==Number(invoice.amount_cents))return json({error:'Pagamento não confirmado.'},400);
  try{await env.DB.prepare(`UPDATE system_invoices SET paid_at=CURRENT_TIMESTAMP,transaction_nsu=?,invoice_slug=? WHERE order_nsu=? AND paid_at IS NULL`).bind(transaction,slug,id).run()}catch{return json({error:'Transação já registrada.'},409)}
  const saved=await env.DB.prepare(`SELECT transaction_nsu FROM system_invoices WHERE order_nsu=?`).bind(id).first();
  return saved?.transaction_nsu===transaction?json({ok:true}):json({error:'Fatura já paga.'},409);
}
async function systemInvoiceAdmin(request,env,url){
  if(request.method==='GET'){
    const current=await systemInvoiceCurrent(env.DB),history=(await env.DB.prepare(`SELECT reference,amount_cents,due_on,paid_at FROM system_invoices WHERE paid_at IS NOT NULL ORDER BY reference DESC`).all()).results||[];
    return json({current,history,key_configured:Boolean(env.INFINITEPAY_API_KEY)});
  }
  if(request.method!=='POST')return json({error:'Método inválido.'},405);
  if(!env.INFINITEPAY_API_KEY)return json({error:'Configure a chave InfinitePay no servidor.'},503);
  const invoice=await systemInvoiceCurrent(env.DB);
  if(invoice.paid_at)return json({error:'Esta fatura já foi paga.'},409);
  if(invoice.checkout_url)return json({url:invoice.checkout_url});
  const locked=await env.DB.prepare(`UPDATE system_invoices SET checkout_state='creating' WHERE reference=? AND checkout_state='new' AND checkout_url IS NULL AND paid_at IS NULL`).bind(invoice.reference).run();
  if(!locked.meta.changes)return json({error:'A cobrança já está sendo criada ou precisa ser conferida. Não gere outro link.'},409);
  const payload={handle:INFINITEPAY_HANDLE,order_nsu:invoice.order_nsu,items:[{description:`Mensalidade sistema - ${invoice.reference}`,price:invoice.amount_cents,quantity:1}],webhook_url:'https://acailandia.wpnz.com.br/api/integrations/infinitepay/system-invoice',options:{assured_installments:0,single_payment:true,require_delivery_address:false,payment_methods_enabled:['credit_card','pix']}};
  let data;try{const response=await fetch('https://api.checkout.infinitepay.io/links',{method:'POST',headers:{'Content-Type':'application/json','X-Api-Key':env.INFINITEPAY_API_KEY},body:JSON.stringify(payload)});if(!response.ok)throw new Error('checkout');data=await response.json();const link=new URL(data.url);if(link.protocol!=='https:'||(link.hostname!=='infinitepay.io'&&!link.hostname.endsWith('.infinitepay.io')))throw new Error('url');await env.DB.prepare(`UPDATE system_invoices SET checkout_url=?,checkout_state='ready' WHERE reference=? AND checkout_state='creating'`).bind(link.href,invoice.reference).run();return json({url:link.href})}catch{return json({error:'Não foi possível confirmar a criação do link. Confira na InfinitePay antes de tentar novamente.'},503)}
}

async function api(request, env, url) {
  if(url.pathname==='/api/integrations/infinitepay/system-invoice'&&request.method==='POST')return systemInvoiceWebhook(request,env);
  if (url.pathname === "/api/integrations/pedeai/webhook" && request.method === "POST") {
    const settings=await env.DB.prepare(`SELECT pedeai_enabled FROM settings WHERE id=1`).first();
    if (!settings?.pedeai_enabled) return json({ error:"Integração PedeAI em preparação. Conclua a homologação antes de liberar o recebimento." },503);
    return json({ error:"Endpoint PedeAI liberado para homologação; o mapeamento de pedidos será ativado após a especificação técnica aprovada." },501);
  }
  if (url.pathname === "/api/scale/weight" && request.method === "POST") {
    if (!(await scaleAuthorized(request, env))) return json({ error:"Ponte de balança não autorizada." },401);
    const body=await readJson(request),rawKg=Number(String(body?.Liquido??body?.Bruto??"").replace(",",".")), grams=Math.max(0,Math.min(32000,body?.grams!=null?int(body.grams):Math.round(rawKg*1000)));
    await env.DB.prepare(`UPDATE settings SET scale_last_grams=?,scale_captured_at=?,updated_at=CURRENT_TIMESTAMP WHERE id=1`).bind(grams,new Date().toISOString()).run();
    return json({ ok:true,grams });
  }
  await seed(env.DB);
  if (url.pathname === "/api/catalog" && request.method === "GET") return publicCatalog(env,validBranch(url.searchParams.get("branch")));
  if (url.pathname === "/api/analytics/visit" && request.method === "POST") {
    const body=await readJson(request),visitorKey=clean(body?.visitor_key,80),visitedOn=brazilCalendar().date,branchId=validBranch(body?.branch_id||url.searchParams.get("branch"));
    if (!/^[a-zA-Z0-9-]{16,80}$/.test(visitorKey)) return json({ error:"Visita inválida." },400);
    const settings=await env.DB.prepare(`SELECT business_hours_json FROM settings WHERE id=1`).first();
    if(!visitWindowOpen(settings))return json({ ok:true,counted:false,reason:"outside_operational_window" });
    await env.DB.prepare(`INSERT OR IGNORE INTO site_visits (visitor_key,visited_on,branch_id) VALUES (?,?,?)`).bind(visitorKey,visitedOn,branchId).run();
    return json({ ok:true,counted:true });
  }
  if (url.pathname === "/api/tables" && request.method === "GET") return json(await tableBoard(env));
  if (url.pathname === "/api/orders" && request.method === "POST") {
    try { const body=await readJson(request); body.branch_id=validBranch(body?.branch_id||url.searchParams.get("branch")); return json(await createOrder(env, body, "online"), 201); }
    catch (error) { return json({ error: error.message || "Não foi possível criar o pedido." }, 400); }
  }
  if (url.pathname === "/api/abandoned-carts" && request.method === "POST") {
    try { return json(await saveAbandonedCart(env,await readJson(request))); }
    catch (error) { return json({ error:error.message||"Não foi possível salvar o carrinho." },400); }
  }
  const publicOrder = url.pathname.match(/^\/api\/orders\/([^/]+)$/);
  if (publicOrder && request.method === "GET") {
    const order = await env.DB.prepare(`SELECT id,status,customer_name,phone,order_type,address,city,neighborhood,street,house_number,block,reference_point,complement,payment_method,payment_status,subtotal_cents,delivery_fee_cents,total_cents,cancel_reason,created_at,updated_at FROM orders WHERE id=?`).bind(publicOrder[1]).first();
    if (!order) return json({ error: "Pedido não encontrado." }, 404);
    const items = (await env.DB.prepare(`SELECT product_name,quantity,unit_price_cents,complements_json,notes FROM order_items WHERE order_id=?`).bind(order.id).all()).results;
    return json({ ...order, items });
  }
  if (url.pathname === "/api/admin/login" && request.method === "POST") {
    const body = await readJson(request);
    const adminPin = env.ADMIN_PIN || env.OWNER_PASSWORD;
    if (!adminPin || !env.SESSION_SECRET) return json({ error: "O acesso do proprietário ainda não foi configurado." }, 503);
    if (clean(body?.pin, 32) !== String(adminPin)) return json({ error: "PIN incorreto." }, 401);
    const expires = String(Date.now() + 12 * 60 * 60 * 1000);
    const token = `${expires}.${await hmac(expires, env.SESSION_SECRET)}`;
    const secure = url.protocol === "https:" ? "; Secure" : "";
    return json({ ok: true }, 200, { "set-cookie": `loja_admin=${encodeURIComponent(token)}; HttpOnly${secure}; SameSite=Strict; Path=/; Max-Age=43200` });
  }
  if (url.pathname === "/api/admin/logout" && request.method === "POST") return json({ ok:true }, 200, { "set-cookie": "loja_admin=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0" });
  if (url.pathname === "/api/cashier/login" && request.method === "POST") {
    const body=await readJson(request),branchId=validBranch(body?.branch_id),expected=env.CASHIER_SG_PIN||env.CASHIER_DOM_PIN,pin=clean(body?.pin,32);
    if(!env.SESSION_SECRET)return json({error:"O acesso do caixa ainda não foi configurado."},503);
    await ensureCashierAccessTable(env.DB);const access=await env.DB.prepare(`SELECT pin_hash FROM cashier_access WHERE id=1`).first();
    if(access?.pin_hash?await sha256(pin)!==access.pin_hash:(!expected||pin!==String(expected)))return json({error:"PIN incorreto."},401);
    const expires=String(Date.now()+12*60*60*1000),token=`${branchId}.${expires}.${await hmac(`${branchId}.${expires}.cashier`,env.SESSION_SECRET)}`,secure=url.protocol==="https:"?"; Secure":"";
    return json({ok:true,branch_id:branchId},200,{"set-cookie":`loja_cashier=${encodeURIComponent(token)}; HttpOnly${secure}; SameSite=Strict; Path=/; Max-Age=43200`});
  }
  if (url.pathname === "/api/cashier/logout" && request.method === "POST") return json({ok:true},200,{"set-cookie":"loja_cashier=; HttpOnly; SameSite=Strict; Path=/; Max-Age=0"});
  if (url.pathname === "/api/cashier/orders" && request.method === "GET") {
    const branch=await cashierBranch(request,env), requestedBranch=validBranch(url.searchParams.get("branch"));
    if(!branch)return json({error:"Acesso não autorizado."},401);
    if(!requestedBranch||requestedBranch!==branch)return json({error:"Este acesso de caixa pertence à outra unidade."},403);
    // Métricas e pedidos antigos não podem impedir a abertura do caixa. Algumas
    // bases criadas antes dos relatórios não possuem todas as colunas auxiliares.
    const [orders,visits]=await Promise.all([
      listAdminOrders(env,branch).catch(error=>{console.error("Falha não crítica ao carregar pedidos do caixa",error);return []}),
      safeVisitSummary(env,undefined,undefined,branch)
    ]);
    return json({branch_id:branch,orders,visits});
  }
  if (url.pathname === "/api/cashier/catalog" && request.method === "GET") {
    const branch=await cashierBranch(request,env), requestedBranch=validBranch(url.searchParams.get("branch"));
    if(!branch)return json({error:"Acesso não autorizado."},401);
    if(!requestedBranch||requestedBranch!==branch)return json({error:"Este acesso de caixa pertence à outra unidade."},403);
    return json(await getCatalog(env,false,branch));
  }
  if (url.pathname === "/api/cashier/employees" && request.method === "GET") {
    const branch=await cashierBranch(request,env);if(!branch)return json({error:"Acesso não autorizado."},401);
    return json({employees:(await env.DB.prepare(`SELECT id,name FROM employees WHERE is_active=1 ORDER BY name`).all()).results||[]});
  }
  if (url.pathname === "/api/cashier/cash-register" && request.method === "GET") {
    const branch=await cashierBranch(request,env);if(!branch)return json({error:"Acesso não autorizado."},401);
    return json(await cashRegisterSummary(env.DB,branch));
  }
  if (url.pathname === "/api/cashier/cash-register" && request.method === "POST") {
    const branch=await cashierBranch(request,env);if(!branch)return json({error:"Acesso não autorizado."},401);
    try{return json(await cashRegisterAction(env,branch,await readJson(request)))}catch(error){return json({error:error.message||"Não foi possível atualizar o caixa."},400)}
  }
  if (url.pathname === "/api/cashier/scale/current" && request.method === "GET") {
    const branch=await cashierBranch(request,env); if(!branch)return json({error:"Acesso não autorizado."},401);
    try {
      const row=await env.DB.prepare(`SELECT scale_last_grams,scale_captured_at,self_service_price_per_kg_cents FROM settings WHERE id=1`).first();
      return json({grams:int(row?.scale_last_grams),captured_at:row?.scale_captured_at||"",server_time:new Date().toISOString(),price_per_kg_cents:int(row?.self_service_price_per_kg_cents,3000)});
    } catch(error) {
      console.error("Balança ainda não configurada",error);
      return json({grams:0,captured_at:"",price_per_kg_cents:3000});
    }
  }
  if (url.pathname === "/api/cashier/orders" && request.method === "POST") {
    const branch=await cashierBranch(request,env); if(!branch)return json({error:"Acesso não autorizado."},401);
    try { const body=await readJson(request),productIds=[...new Set((Array.isArray(body?.items)?body.items:[]).map(item=>int(item?.product_id)).filter(Boolean))];
      if(productIds.length){const available=(await env.DB.prepare(`SELECT p.id FROM products p LEFT JOIN product_branches pb ON pb.product_id=p.id AND pb.branch_id=? WHERE p.id IN (${productIds.map(()=>"?").join(",")}) AND p.is_available=1 AND COALESCE(pb.is_available,1)=1`).bind(branch,...productIds).all()).results;if(available.length!==productIds.length)return json({error:"Um ou mais produtos não estão disponíveis nesta unidade."},400);}
      body.branch_id=branch; return json(await createOrder(env,body,"counter"),201); }
    catch(error){return json({error:error.message||"Não foi possível registrar o pedido."},400);}
  }
  const cashierOrderItems=url.pathname.match(/^\/api\/cashier\/orders\/([^/]+)\/items$/);
  if(cashierOrderItems&&request.method==="POST"){
    const branch=await cashierBranch(request,env); if(!branch)return json({error:"Acesso não autorizado."},401);
    try{const body=await readJson(request),productIds=[...new Set((Array.isArray(body?.items)?body.items:[]).map(item=>int(item?.product_id)).filter(Boolean))];
      if(productIds.length){const available=(await env.DB.prepare(`SELECT p.id FROM products p LEFT JOIN product_branches pb ON pb.product_id=p.id AND pb.branch_id=? WHERE p.id IN (${productIds.map(()=>"?").join(",")}) AND p.is_available=1 AND COALESCE(pb.is_available,1)=1`).bind(branch,...productIds).all()).results;if(available.length!==productIds.length)return json({error:"Um ou mais produtos não estão disponíveis nesta unidade."},400);}
      return json(await appendCounterOrderItems(env,cashierOrderItems[1],body,branch));
    }catch(error){return json({error:error.message||"Não foi possível adicionar itens ao pedido."},400);}
  }
  const cashierOrderDetails=url.pathname.match(/^\/api\/cashier\/orders\/([^/]+)\/details$/);
  if(cashierOrderDetails&&request.method==="PATCH"){
    const branch=await cashierBranch(request,env); if(!branch)return json({error:"Acesso não autorizado."},401);
    const order=await env.DB.prepare(`SELECT id FROM orders WHERE id=? AND branch_id=?`).bind(cashierOrderDetails[1],branch).first();
    if(!order)return json({error:"Pedido não encontrado nesta unidade."},404);
    try { const result=await updateOrderDetails(env,cashierOrderDetails[1],await readJson(request)); await auditStatement(env.DB,"cashier_order_details_edited","order",cashierOrderDetails[1],`Caixa alterou os dados do pedido ${cashierOrderDetails[1]}`,{branch_id:branch}).run(); return json(result); }
    catch(error){return json({error:error.message||"Não foi possível editar o pedido."},400);}
  }
  const cashierOrderMetadata=url.pathname.match(/^\/api\/cashier\/orders\/([^/]+)\/metadata$/);
  if(cashierOrderMetadata&&request.method==="PATCH"){
    const branch=await cashierBranch(request,env);if(!branch)return json({error:"Acesso não autorizado."},401);
    const order=await env.DB.prepare(`SELECT id,branch_id,customer_name,table_name,notes,table_number,channel,status FROM orders WHERE id=? AND branch_id=?`).bind(cashierOrderMetadata[1],branch).first();
    if(!order||order.channel!=="counter"||!order.table_number)return json({error:"Comanda de mesa não encontrada nesta unidade."},404);
    if(order.status==="cancelado"||order.status==="concluido")return json({error:"Não é possível editar uma comanda finalizada."},409);
    const body=await readJson(request),customerName=clean(body?.customer_name,120)||`Mesa ${String(order.table_number).padStart(2,"0")}`,tableName=clean(body?.table_name,80),notes=String(body?.notes??"").replace(/\r\n/g,"\n").trim().slice(0,1000);
    await env.DB.prepare(`UPDATE orders SET customer_name=?,table_name=?,notes=?,updated_at=CURRENT_TIMESTAMP WHERE id=? AND branch_id=?`).bind(customerName,tableName,notes,order.id,branch).run();
    await auditStatement(env.DB,"cashier_table_metadata_edited","order",order.id,`Caixa corrigiu identificação da comanda ${order.id}`,{branch_id:branch}).run();
    return json({ok:true,customer_name:customerName,table_name:tableName,notes});
  }
  const cashierOrderCancel=url.pathname.match(/^\/api\/cashier\/orders\/([^/]+)\/cancel$/);
  if(cashierOrderCancel&&request.method==="PATCH"){
    const branch=await cashierBranch(request,env); if(!branch)return json({error:"Acesso não autorizado."},401);
    if(await env.DB.prepare(`SELECT id FROM order_partial_payments WHERE order_id=? AND voided_at IS NULL LIMIT 1`).bind(cashierOrderCancel[1]).first())return json({error:"A comanda possui pagamentos parciais; confira o reembolso antes de cancelar."},409);
    const body=await readJson(request),reason=clean(body?.reason,500);
    if(!reason)return json({error:"Informe o motivo do cancelamento."},400);
    const result=await env.DB.prepare(`UPDATE orders SET status='cancelado',cancel_reason=?,updated_at=CURRENT_TIMESTAMP WHERE id=? AND branch_id=? AND status<>'cancelado'`).bind(reason,cashierOrderCancel[1],branch).run();
    if(!result.meta.changes)return json({error:"Pedido não encontrado nesta unidade ou já cancelado."},404);
    await auditStatement(env.DB,"cashier_order_cancelled","order",cashierOrderCancel[1],`Caixa cancelou pedido ${cashierOrderCancel[1]}`,{branch_id:branch,reason}).run();
    return json({ok:true,status:"cancelado",cancel_reason:reason});
  }
  const cashierOrderDelete=url.pathname.match(/^\/api\/cashier\/orders\/([^/]+)$/);
  if(cashierOrderDelete&&request.method==="DELETE"){
    const branch=await cashierBranch(request,env); if(!branch)return json({error:"Acesso não autorizado."},401);
    const body=await readJson(request),submitted=String(body?.password||""),configured=String(env.DELETE_ORDER_PASSWORD||"");
    const passwordMatches=configured ? submitted===configured : await sha256(submitted)===DELETE_ORDER_PASSWORD_HASH;
    if(!passwordMatches)return json({error:"Senha de exclusão incorreta."},401);
    const order=await env.DB.prepare(`SELECT * FROM orders WHERE id=? AND branch_id=?`).bind(cashierOrderDelete[1],branch).first();
    if(!order)return json({error:"Pedido não encontrado nesta unidade."},404);
    if(order.payment_status==='aberto'&&await env.DB.prepare(`SELECT id FROM order_partial_payments WHERE order_id=? AND voided_at IS NULL LIMIT 1`).bind(order.id).first())return json({error:"Pedido com pagamentos parciais em aberto não pode ser excluído."},409);
    const items=(await env.DB.prepare(`SELECT product_name,quantity,unit_price_cents FROM order_items WHERE order_id=? ORDER BY id`).bind(order.id).all()).results;
    await env.DB.batch([
      auditStatement(env.DB,"cashier_order_deleted","order",order.id,`Caixa excluiu pedido ${order.id}`,{branch_id:branch,customer_name:order.customer_name,total_cents:order.total_cents,status:order.status,created_at:order.created_at,items}),
      env.DB.prepare(`DELETE FROM print_jobs WHERE order_id=?`).bind(order.id),
      env.DB.prepare(`DELETE FROM order_payments WHERE order_id=?`).bind(order.id),
      env.DB.prepare(`DELETE FROM order_items WHERE order_id=?`).bind(order.id),
      env.DB.prepare(`DELETE FROM orders WHERE id=? AND branch_id=?`).bind(order.id,branch)
    ]);
    return json({ok:true,id:order.id});
  }
  const cashierOrderStatus=url.pathname.match(/^\/api\/cashier\/orders\/([^/]+)$/);
  if(cashierOrderStatus&&request.method==="PATCH") {
    const branch=await cashierBranch(request,env),body=await readJson(request),status=clean(body?.status,30);
    if(!branch)return json({error:"Acesso não autorizado."},401);
    if(!ORDER_STATUSES.has(status)||status==="cancelado")return json({error:"Status inválido."},400);
    if(status==='concluido'&&await env.DB.prepare(`SELECT id FROM order_partial_payments WHERE order_id=? AND voided_at IS NULL LIMIT 1`).bind(cashierOrderStatus[1]).first())return json({error:"Finalize o recebimento dos pagamentos parciais antes de concluir."},409);
    const previous=await env.DB.prepare(`SELECT status FROM orders WHERE id=? AND branch_id=?`).bind(cashierOrderStatus[1],branch).first();
    if(!previous)return json({error:"Pedido não encontrado nesta unidade."},404);
    await env.DB.batch([env.DB.prepare(`UPDATE orders SET status=?,cancel_reason='',updated_at=CURRENT_TIMESTAMP WHERE id=? AND branch_id=?`).bind(status,cashierOrderStatus[1],branch),auditStatement(env.DB,"cashier_order_status_changed","order",cashierOrderStatus[1],`Caixa alterou pedido ${cashierOrderStatus[1]} para ${statusLabelForAudit(status)}`,{from:previous.status,to:status,branch_id:branch})]);
    return json({ok:true,status});
  }
  const cashierPayment=url.pathname.match(/^\/api\/cashier\/orders\/([^/]+)\/payment$/);
  if(cashierPayment&&request.method==="PATCH") {
    const branch=await cashierBranch(request,env),body=await readJson(request),paymentStatus=clean(body?.payment_status,20)==="aberto"?"aberto":"pago";
    if(!branch)return json({error:"Acesso não autorizado."},401);
    const order=await env.DB.prepare(`SELECT o.*,s.employee_discount_percent,EXISTS(SELECT 1 FROM order_bill_splits b WHERE b.order_id=o.id) AS has_bill_split,e.id AS matched_employee_id,e.name AS matched_employee_name FROM orders o LEFT JOIN settings s ON s.id=1 LEFT JOIN employees e ON e.id=? AND e.is_active=1 WHERE o.id=? AND o.branch_id=?`).bind(int(body?.employee_id),cashierPayment[1],branch).first();
    if(!order)return json({error:"Pedido não encontrado nesta unidade."},404);
    if(await env.DB.prepare(`SELECT id FROM order_partial_payments WHERE order_id=? AND voided_at IS NULL LIMIT 1`).bind(order.id).first())return json({error:"Esta comanda possui pagamentos parciais; finalize pela tela de mesas."},409);
    if(order.has_bill_split)return json({error:"Esta comanda jÃ¡ possui pagamentos divididos por item. Continue pelo botÃ£o Dividir conta."},409);
    if(Array.isArray(body?.payments)&&body.payments.length>50)return json({error:"Limite de 50 pagamentos por comanda."},400);
    const requestedPayments=Array.isArray(body?.payments)?body.payments.map(payment=>({method:paymentMethod(payment?.method),amount_cents:Math.max(0,int(payment?.amount_cents))})).filter(payment=>payment.amount_cents>0):[];
    const grossTotal=Math.max(0,int(order.subtotal_cents)+int(order.delivery_fee_cents)+int(order.waiter_fee_cents));
    const employee=paymentStatus==="pago"&&bool(body?.employee_discount)&&order.matched_employee_id?{id:order.matched_employee_id,name:order.matched_employee_name}:null;
    const isEmployee=Boolean(employee);
    if(paymentStatus==="pago"&&bool(body?.employee_discount)&&!employee)return json({error:"Selecione o funcionário responsável pela compra."},400);
    const discountMode=clean(body?.discount_mode,20);
    const discountType=isEmployee?"funcionario":(discountMode==="percent"?"percent":(discountMode==="amount"?"amount":""));
    const discountCents=paymentStatus!=="pago"?0:Math.min(grossTotal,isEmployee?Math.round(grossTotal*Math.max(0,Math.min(100,int(order.employee_discount_percent)))/100):discountType==="percent"?Math.round(grossTotal*Math.max(0,Math.min(100,Number(body?.discount_percent)||0))/100):discountType==="amount"?Math.max(0,int(body?.discount_amount_cents)):0);
    const total=Math.max(0,grossTotal-discountCents),splitPayment=new Set(requestedPayments.map(payment=>payment.method)).size>1,method=splitPayment?"misto":(requestedPayments[0]?.method||(body?.payment_method?paymentMethod(body.payment_method):order.payment_method));
    if(method==="folha"&&!isEmployee)return json({error:"Débito em folha é permitido apenas para funcionário identificado."},400);
    if(paymentStatus==="pago"&&requestedPayments.length&&requestedPayments.reduce((sum,payment)=>sum+payment.amount_cents,0)!==total)return json({error:"As formas de pagamento devem somar exatamente o total da conta."},400);
    const cashDue=method==="dinheiro"?total:requestedPayments.filter(payment=>payment.method==="dinheiro").reduce((sum,payment)=>sum+payment.amount_cents,0);
    const cashReceived=paymentStatus==="pago"&&cashDue>0?(body?.cash_received_cents==null?cashDue:Math.max(0,int(body.cash_received_cents))):null;
    if(paymentStatus==="pago"&&cashDue>0&&cashReceived<cashDue)return json({error:"O valor informado deve ser igual ou maior que a parte em dinheiro."},400);
    const change=paymentStatus==="pago"&&cashDue>0?cashReceived-cashDue:null;
    const statements=[env.DB.prepare(`UPDATE orders SET payment_status=?,status=CASE WHEN ?="pago" AND channel=\'counter\' AND table_number IS NOT NULL THEN \'concluido\' ELSE status END,payment_method=?,total_cents=?,discount_cents=?,discount_type=?,employee_discount=?,employee_id=?,employee_name=?,payroll_debit=?,cash_received_cents=?,change_for_cents=?,updated_at=CURRENT_TIMESTAMP WHERE id=? AND branch_id=?`).bind(paymentStatus,paymentStatus,method,total,discountCents,discountType,isEmployee?1:0,employee?.id||null,employee?.name||"",method==="folha"?1:0,cashReceived,change,cashierPayment[1],branch),env.DB.prepare(`DELETE FROM order_payments WHERE order_id=?`).bind(cashierPayment[1])];
    if(paymentStatus==="pago"&&requestedPayments.length)for(const payment of requestedPayments)statements.push(env.DB.prepare(`INSERT INTO order_payments (order_id,method,amount_cents) VALUES (?,?,?)`).bind(order.id,payment.method,payment.amount_cents));
    statements.push(auditStatement(env.DB,paymentStatus==="pago"?"cashier_payment_received":"cashier_payment_reopened","order",cashierPayment[1],paymentStatus==="pago"?`Caixa recebeu pagamento do pedido ${cashierPayment[1]}`:`Caixa reabriu pagamento do pedido ${cashierPayment[1]}`,{branch_id:branch,payment_method:method,payments:requestedPayments,discount_cents:discountCents,discount_type:discountType,employee_discount:isEmployee,cash_received_cents:cashReceived,change_for_cents:change}));
    await env.DB.batch(statements);
    return json({ok:true,payment_status:paymentStatus,payment_method:method,payments:requestedPayments,total_cents:total,discount_cents:discountCents,discount_type:discountType,cash_received_cents:cashReceived,change_for_cents:change});
  }
  const cashierProduct=url.pathname.match(/^\/api\/cashier\/products\/(\d+)$/);
  if(cashierProduct&&request.method==="PATCH") {
    const branch=await cashierBranch(request,env),body=await readJson(request); if(!branch)return json({error:"Acesso não autorizado."},401);
    if(body?.is_available==null)return json({error:"Informe a disponibilidade do produto."},400);
    const product=await env.DB.prepare(`SELECT id,is_available FROM products WHERE id=?`).bind(cashierProduct[1]).first();
    if(!product)return json({error:"Produto não encontrado."},404);
    if(!product.is_available&&bool(body.is_available))return json({error:"Este produto foi desativado pelo proprietário."},400);
    const available=bool(body.is_available)?1:0;
    await env.DB.batch([env.DB.prepare(`INSERT INTO product_branches (product_id,branch_id,is_available) VALUES (?,?,?) ON CONFLICT(product_id,branch_id) DO UPDATE SET is_available=excluded.is_available`).bind(product.id,branch,available),auditStatement(env.DB,"cashier_product_availability_changed","product",String(product.id),`Caixa alterou disponibilidade do produto ${product.id}`,{branch_id:branch,is_available:Boolean(available)})]);
    await clearCatalogCache();
    return json({ok:true,is_available:Boolean(available)});
  }
  if (url.pathname === "/api/print/jobs" && request.method === "GET") {
    if (!(await printBridgeAuthorized(request,env))) return json({ error:"Chave de impressão inválida." },401);
    return json({ jobs:await listPrintJobs(env) });
  }
  const printJob = url.pathname.match(/^\/api\/print\/jobs\/(\d+)$/);
  if (printJob && request.method === "PATCH") {
    if (!(await printBridgeAuthorized(request,env))) return json({ error:"Chave de impressão inválida." },401);
    const body = await readJson(request); const status = body?.status === "printed" ? "printed" : "failed";
    await env.DB.prepare(`UPDATE print_jobs SET status=?,attempts=attempts+1,printed_at=CASE WHEN ?='printed' THEN CURRENT_TIMESTAMP ELSE printed_at END,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(status,status,printJob[1]).run();
    return json({ ok:true });
  }
  if(url.pathname==="/api/admin/session"&&request.method==="GET"){if(!(await isAdmin(request,env)))return json({error:"Acesso não autorizado."},401);return json({ok:true})}
  if (url.pathname.startsWith("/api/admin/") && !(await isAdmin(request, env))) {
    const branch=await cashierBranch(request,env),method=request.method,path=url.pathname;
    const orderRoute=path.match(/^\/api\/admin\/orders\/([^/]+)(?:\/(details|items|table-items\/\d+|bill-splits|partial-payments|payment|cancel|reprint|print-receipt|fiado|table-name))?$/);
    const sub=orderRoute?.[2]||"";
    const allowed=Boolean(branch)&&(
      (method==="GET"&&new Set(["/api/admin/orders","/api/admin/tables","/api/admin/products"]).has(path))||
      (method==="PATCH"&&path==="/api/admin/store-availability")||
      (["GET","PUT"].includes(method)&&path==="/api/admin/neighborhood-fees")||
      (method==="POST"&&path==="/api/admin/orders")||
      (method==="GET"&&path==="/api/admin/fiado")||
      (method==="POST"&&(/^\/api\/admin\/fiado\/\d+\/pay$/.test(path)||path==="/api/admin/acai-complements"))||
      (method==="PATCH"&&/^\/api\/admin\/acai-complements\/\d+$/.test(path))||
      (method==="DELETE"&&/^\/api\/admin\/acai-complements\/\d+$/.test(path))||
      (Boolean(orderRoute)&&(
        (method==="GET"&&(sub==="bill-splits"||sub==="partial-payments"))||
        (method==="POST"&&(sub==="bill-splits"||sub==="partial-payments"||sub==="reprint"||sub==="print-receipt"||sub==="fiado"))||
        (method==="PATCH"&&sub!=="bill-splits"&&sub!=="reprint"&&sub!=="print-receipt"&&sub!=="fiado")
      ))
    );
    if(!allowed)return json({error:"Acesso não autorizado."},401);
    if(orderRoute){
      const order=await env.DB.prepare(`SELECT id FROM orders WHERE id=? AND branch_id=?`).bind(orderRoute[1],branch).first();
      if(!order)return json({error:"Pedido não encontrado nesta unidade."},404);
    }
  }
  if(url.pathname==='/api/admin/system-invoice')return systemInvoiceAdmin(request,env,url);
  if(url.pathname==="/api/admin/cashier-access"&&request.method==="GET"){await ensureCashierAccessTable(env.DB);const access=await env.DB.prepare(`SELECT pin_hash,updated_at FROM cashier_access WHERE id=1`).first();return json({configured:Boolean(access?.pin_hash),updated_at:access?.updated_at||""})}
  if(url.pathname==="/api/admin/cashier-access"&&request.method==="PATCH"){const body=await readJson(request),pin=clean(body?.pin,12);if(!/^\d{4,12}$/.test(pin))return json({error:"Use um PIN numérico de 4 a 12 dígitos."},400);await ensureCashierAccessTable(env.DB);await env.DB.batch([env.DB.prepare(`UPDATE cashier_access SET pin_hash=?,updated_at=CURRENT_TIMESTAMP WHERE id=1`).bind(await sha256(pin)),auditStatement(env.DB,"cashier_pin_updated","cashier_access","1","PIN do caixa atualizado pelo proprietário")]);return json({ok:true})}
  if (url.pathname === "/api/admin/employees" && request.method === "GET") return json({employees:(await env.DB.prepare(`SELECT * FROM employees ORDER BY is_active DESC,name`).all()).results||[]});
  if (url.pathname === "/api/admin/employees" && request.method === "POST") {const body=await readJson(request),name=clean(body?.name,100);if(!name)return json({error:"Informe o nome do funcionário."},400);const result=await env.DB.prepare(`INSERT INTO employees (name) VALUES (?)`).bind(name).run();return json({ok:true,id:result.meta.last_row_id})}
  const employeeRoute=url.pathname.match(/^\/api\/admin\/employees\/(\d+)$/);
  if(employeeRoute&&request.method==="PATCH"){const body=await readJson(request),name=clean(body?.name,100);if(!name)return json({error:"Informe o nome do funcionário."},400);await env.DB.prepare(`UPDATE employees SET name=?,is_active=? WHERE id=?`).bind(name,bool(body?.is_active)?1:0,employeeRoute[1]).run();return json({ok:true})}
  if (url.pathname === "/api/admin/employee-purchases" && request.method === "GET") {const from=clean(url.searchParams.get("from"),10)||"2000-01-01",to=clean(url.searchParams.get("to"),10)||"2999-12-31",employeeId=int(url.searchParams.get("employee_id"));const params=[from,to],filter=employeeId?" AND o.employee_id=?":"";if(employeeId)params.push(employeeId);const rows=(await env.DB.prepare(`SELECT o.id,o.created_at,o.employee_id,o.employee_name,o.subtotal_cents,o.discount_cents,o.total_cents,o.payment_method,o.payroll_debit,group_concat(oi.product_name,' • ') AS products FROM orders o LEFT JOIN order_items oi ON oi.order_id=o.id WHERE o.employee_id IS NOT NULL AND o.status!='cancelado' AND date(datetime(o.created_at,'-3 hours')) BETWEEN ? AND ?${filter} GROUP BY o.id ORDER BY datetime(o.created_at) DESC`).bind(...params).all()).results||[];const payroll=rows.filter(row=>bool(row.payroll_debit));return json({rows,summary:{all_count:rows.length,count:payroll.length,gross_cents:payroll.reduce((s,row)=>s+int(row.subtotal_cents),0),discount_cents:payroll.reduce((s,row)=>s+int(row.discount_cents),0),total_cents:payroll.reduce((s,row)=>s+int(row.total_cents),0)}})}
  if (url.pathname === "/api/admin/cash-register" && request.method === "GET") {
    const requested=url.searchParams.get("branch"),branch=BRANCHES[requested]?requested:"acailandia";
    return json({branches:{[branch]:await cashRegisterSummary(env.DB,branch)}});
  }
  if (url.pathname === "/api/admin/cash-register" && request.method === "POST") {
    const body=await readJson(request),branch=validBranch(body?.branch_id);
    try{return json(await cashRegisterAction(env,branch,body))}catch(error){return json({error:error.message||"Não foi possível atualizar o caixa."},400)}
  }
  if (url.pathname === "/api/admin/integrations/status" && request.method === "GET") {
    const row=await env.DB.prepare(`SELECT scale_last_grams,scale_captured_at,scale_agent_token_hash,scale_agent_token_created_at FROM settings WHERE id=1`).first();
    return json({ scale:{ configured:Boolean(env.SCALE_BRIDGE_KEY||row?.scale_agent_token_hash),grams:int(row?.scale_last_grams),captured_at:row?.scale_captured_at||"",token_created_at:row?.scale_agent_token_created_at||""} });
  }
  if (url.pathname === "/api/admin/integrations/scale-token" && request.method === "POST") {
    const bytes=crypto.getRandomValues(new Uint8Array(24)),token=`acailandia-scale-${Array.from(bytes,b=>b.toString(16).padStart(2,"0")).join("")}`;
    await env.DB.prepare(`UPDATE settings SET scale_agent_token_hash=?,scale_agent_token_created_at=?,updated_at=CURRENT_TIMESTAMP WHERE id=1`).bind(await sha256(token),new Date().toISOString()).run();
    return json({token,agent_url:`${url.origin}/api/scale/weight`});
  }
  if (url.pathname === "/api/admin/scale/current" && request.method === "GET") {
    const row=await env.DB.prepare(`SELECT scale_last_grams,scale_captured_at FROM settings WHERE id=1`).first();
    return json({ grams:int(row?.scale_last_grams),captured_at:row?.scale_captured_at||"",server_time:new Date().toISOString() });
  }
  if (url.pathname === "/api/admin/orders" && request.method === "GET") {
    const visits=await safeVisitSummary(env,undefined,undefined,"acailandia");
    return json({ orders: await listAdminOrders(env,"acailandia"), visits:{...visits,branches:{acailandia:visits}} });
  }
  if (url.pathname === "/api/admin/order-management" && request.method === "GET") {
    try { return json(await orderManagementReport(env,url)); }
    catch (error) {
      console.error("Falha no relatório de gestão", error);
      const local=brazilCalendar(),branch=validBranch(url.searchParams.get("branch"));
      let orders=[]; try { orders=await listAdminOrders(env,branch); } catch (_) {}
      const products=[...orders.flatMap(order=>order.items||[])].reduce((rows,item)=>{const current=rows.find(row=>row.product_name===item.product_name);if(current){current.quantity+=int(item.quantity);current.total_cents+=int(item.quantity)*int(item.unit_price_cents)}else rows.push({product_name:item.product_name,quantity:int(item.quantity),total_cents:int(item.quantity)*int(item.unit_price_cents)});return rows},[]).sort((a,b)=>b.quantity-a.quantity).slice(0,10);
      const summary={total_orders:orders.length,cancelled_orders:orders.filter(order=>order.status==="cancelado").length,revenue_cents:orders.filter(order=>order.status!=="cancelado").reduce((sum,order=>sum+int(order.total_cents)),0)};
      return json({ from:local.date,to:local.date,branch_id:branch,orders,products,neighborhoods:[],summary,visits:{today:0,total:0,period:0,from:local.date,to:local.date,by_day:[]},partial:true });
    }
  }
  if (url.pathname === "/api/admin/neighborhood-fees" && request.method === "GET") {
    const result=await env.DB.prepare(`SELECT branch_id,city,neighborhood,distance_km,fee_cents FROM branch_neighborhood_fees WHERE branch_id IN ('sao-goncalo','dom-avelar') ORDER BY city,neighborhood,branch_id`).all();
    return json({ fees:result.results||[] });
  }
  if (url.pathname === "/api/admin/neighborhood-fees" && request.method === "PUT") {
    const body=await readJson(request),allowedCities=new Set(["Petrolina","Juazeiro"]),seen=new Set(),fees=[];
    for(const item of Array.isArray(body?.fees)?body.fees:[]){
      const city=clean(item?.city,40),neighborhood=clean(item?.neighborhood,100),key=`${city}\u0000${neighborhood}`;
      if(!allowedCities.has(city)||!neighborhood||seen.has(key))continue;
      seen.add(key);
      fees.push({city,neighborhood,sao:Math.max(0,Math.min(100000,int(item?.sao_goncalo_fee_cents))),dom:Math.max(0,Math.min(100000,int(item?.dom_avelar_fee_cents)))});
    }
    if(!fees.length)return json({ error:"Informe pelo menos um bairro válido." },400);
    const statements=[];
    for(const fee of fees)for(const [branchId,feeCents] of [["sao-goncalo",fee.sao],["dom-avelar",fee.dom]])statements.push(env.DB.prepare(`INSERT INTO branch_neighborhood_fees (branch_id,city,neighborhood,distance_km,fee_cents,updated_at) VALUES (?,?,?,0,?,CURRENT_TIMESTAMP) ON CONFLICT(branch_id,city,neighborhood) DO UPDATE SET distance_km=excluded.distance_km,fee_cents=excluded.fee_cents,updated_at=CURRENT_TIMESTAMP`).bind(branchId,fee.city,fee.neighborhood,feeCents));
    for(let index=0;index<statements.length;index+=80)await env.DB.batch(statements.slice(index,index+80));
    await auditStatement(env.DB,"branch_neighborhood_fees_updated","settings","branches",`Taxas de ${fees.length} bairros atualizadas nas duas unidades`,{neighborhood_count:fees.length}).run();
    await clearCatalogCache();
    return json({ ok:true,count:fees.length });
  }
  if (url.pathname === "/api/admin/audit" && request.method === "GET") return json({ entries:await listAuditLog(env) });
  if (url.pathname === "/api/admin/abandoned-carts" && request.method === "GET") return json({ carts: await listAbandonedCarts(env) });
  const abandonedCartStatus = url.pathname.match(/^\/api\/admin\/abandoned-carts\/([^/]+)$/);
  if (abandonedCartStatus && request.method === "PATCH") {
    const body=await readJson(request),status=clean(body?.status,20);
    if (!new Set(["dismissed","active"]).has(status)) return json({ error:"Situação inválida." },400);
    await env.DB.prepare(`UPDATE abandoned_carts SET status=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(status,abandonedCartStatus[1]).run();
    return json({ ok:true,status });
  }
  if (url.pathname === "/api/admin/store-availability" && request.method === "PATCH") {
    const body = await readJson(request),current=await env.DB.prepare(`SELECT * FROM settings WHERE id=1`).first();
    const hours = Array.isArray(body?.business_hours) ? businessHours(JSON.stringify(body.business_hours)) : businessHours(current.business_hours_json);
    const manualClosed = body?.manual_closed == null ? Boolean(current.manual_closed) : bool(body.manual_closed);
    const reason=clean(body?.manual_closed_reason,160),serializedHours=JSON.stringify(hours);
    await env.DB.prepare(`UPDATE settings SET manual_closed=?,manual_closed_reason=?,business_hours_json=?,closing_time=?,updated_at=CURRENT_TIMESTAMP WHERE id=1`).bind(manualClosed?1:0,reason,serializedHours,hours.find(row=>row.enabled)?.close||"23:20").run();
    // O funcionamento não pode deixar de ser salvo caso o registro de auditoria esteja indisponível.
    try { await auditStatement(env.DB,"availability_changed","settings","1",manualClosed?"Loja fechada manualmente":"Funcionamento da loja atualizado",{ manual_closed:manualClosed,business_hours:hours }).run(); } catch (_) {}
    await clearCatalogCache();
    return json({ ok:true,...storeAvailability({...current,manual_closed:manualClosed?1:0,manual_closed_reason:reason,business_hours_json:serializedHours}) });
  }
  if (url.pathname === "/api/admin/tables" && request.method === "GET") return json(await tableBoard(env));
  const tableNameRoute=url.pathname.match(/^\/api\/admin\/orders\/([^/]+)\/table-name$/);
  if (tableNameRoute && request.method === "PATCH") {
    try {
      const body=await readJson(request),order=await env.DB.prepare(`SELECT id,table_number,status FROM orders WHERE id=?`).bind(tableNameRoute[1]).first();
      if(!order||!order.table_number||order.status==="concluido"||order.status==="cancelado")return json({error:"A mesa precisa estar aberta para ser renomeada."},400);
      const name=clean(body.table_name,80);
      await env.DB.prepare(`UPDATE orders SET table_name=? WHERE id=?`).bind(name||null,order.id).run();
      let customer=null;
      if(typeof body.customer_name==='string'&&clean(body.customer_name,100)){customer=clean(body.customer_name,100);await env.DB.prepare(`UPDATE orders SET customer_name=? WHERE id=?`).bind(customer,order.id).run()}
      return json({ ok:true,table_name:name,customer_name:customer });
    } catch (error) { return json({ error: error.message || "Não foi possível renomear a mesa." }, 400); }
  }
  if (url.pathname === "/api/admin/orders" && request.method === "POST") {
    try { const body=await readJson(request);if(!(await isAdmin(request,env)))body.branch_id=await cashierBranch(request,env);const created=await createOrder(env,body,"counter");const tableName=clean(body.table_name,80);if(tableName&&created?.id)await env.DB.prepare(`UPDATE orders SET table_name=? WHERE id=? AND table_number IS NOT NULL`).bind(tableName,created.id).run();return json(created, 201); }
    catch (error) { return json({ error: error.message || "Não foi possível criar o pedido." }, 400); }
  }
  const orderDetails = url.pathname.match(/^\/api\/admin\/orders\/([^/]+)\/details$/);
  if (orderDetails && request.method === "PATCH") {
    try { return json(await updateOrderDetails(env,orderDetails[1],await readJson(request))); }
    catch (error) { return json({ error:error.message || "Não foi possível editar os dados do pedido." },400); }
  }
  const orderItems = url.pathname.match(/^\/api\/admin\/orders\/([^/]+)\/items$/);
  if (orderItems && request.method === "PATCH") {
    try { return json(await updateOrderItems(env,orderItems[1],await readJson(request))); }
    catch (error) { return json({ error:error.message || "Não foi possível editar o pedido." },400); }
  }
  const tableItemAction=url.pathname.match(/^\/api\/admin\/orders\/([^/]+)\/table-items\/(\d+)$/);
  if(tableItemAction&&request.method==="PATCH"){
    const body=await readJson(request),action=body?.action,orderId=tableItemAction[1],itemId=int(tableItemAction[2]);
    if(!new Set(["identify","edit","delete","transfer"]).has(action))return json({error:"Ação inválida."},400);
    const order=await env.DB.prepare(`SELECT * FROM orders WHERE id=?`).bind(orderId).first();
    const item=await env.DB.prepare(`SELECT oi.*,tl.label AS table_label FROM order_items oi LEFT JOIN table_item_labels tl ON tl.order_item_id=oi.id WHERE oi.id=? AND oi.order_id=?`).bind(itemId,orderId).first();
    if(!order||!item)return json({error:"Item não encontrado nesta comanda."},404);
    if(order.channel!=="counter"||!order.table_number||order.status==="concluido"||order.status==="cancelado"||order.payment_status!=="aberto")return json({error:"A comanda precisa estar aberta e sem pagamento finalizado."},400);
    if(action==="transfer"){
      const destinationId=clean(body?.destination_order_id,80);
      if(!destinationId||destinationId===orderId)return json({error:"Selecione outra comanda aberta."},400);
      const dest=await env.DB.prepare(`SELECT * FROM orders WHERE id=? AND branch_id=? AND channel='counter' AND table_number IS NOT NULL AND status NOT IN ('concluido','cancelado') AND payment_status='aberto'`).bind(destinationId,order.branch_id).first();
      if(!dest)return json({error:"A mesa de destino não está aberta nesta unidade."},409);
      const amount=int(item.quantity)*int(item.unit_price_cents);
      const values=o=>{const subtotal=int(o.subtotal_cents),fee=int(o.waiter_fee_cents);return {subtotal,fee,total:int(o.total_cents)}};
      const from=values(order),to=values(dest);
      if(from.subtotal<amount)return json({error:"O valor do item não corresponde ao subtotal da comanda."},409);
      const totals=(o,subtotal)=>{const fee=o.fee&&o.subtotal?Math.round(subtotal*o.fee/o.subtotal):0;return {subtotal,fee,total:subtotal+fee+int(o===from?order.delivery_fee_cents:dest.delivery_fee_cents)}};
      const a=totals(from,from.subtotal-amount),b=totals(to,to.subtotal+amount);
      const guard=env.DB.prepare(`INSERT INTO table_item_mutation_guard(valid) SELECT CASE WHEN
        EXISTS(SELECT 1 FROM order_items WHERE id=? AND order_id=? AND quantity=? AND unit_price_cents=? AND product_name=? AND COALESCE(notes,'')=? AND COALESCE(complements_json,'')=?)
        AND (SELECT COUNT(*) FROM orders o WHERE o.id IN (?,?) AND o.branch_id=? AND o.channel='counter' AND o.table_number IS NOT NULL AND o.status NOT IN ('concluido','cancelado') AND o.payment_status='aberto' AND COALESCE(o.discount_cents,0)=0 AND NOT EXISTS(SELECT 1 FROM order_bill_splits s WHERE s.order_id=o.id) AND NOT EXISTS(SELECT 1 FROM order_partial_payments p WHERE p.order_id=o.id AND p.voided_at IS NULL))=2
        AND EXISTS(SELECT 1 FROM orders WHERE id=? AND subtotal_cents=? AND total_cents=? AND COALESCE(waiter_fee_cents,0)=?)
        AND EXISTS(SELECT 1 FROM orders WHERE id=? AND subtotal_cents=? AND total_cents=? AND COALESCE(waiter_fee_cents,0)=?) THEN 1 ELSE 0 END`).bind(itemId,orderId,item.quantity,item.unit_price_cents,item.product_name,item.notes||'',item.complements_json||'',orderId,destinationId,order.branch_id,orderId,from.subtotal,from.total,from.fee,destinationId,to.subtotal,to.total,to.fee);
      try{await env.DB.batch([guard,env.DB.prepare(`DELETE FROM table_item_mutation_guard`),env.DB.prepare(`UPDATE order_items SET order_id=? WHERE id=? AND order_id=?`).bind(destinationId,itemId,orderId),env.DB.prepare(`UPDATE orders SET subtotal_cents=?,waiter_fee_cents=?,total_cents=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(a.subtotal,a.fee,a.total,orderId),env.DB.prepare(`UPDATE orders SET subtotal_cents=?,waiter_fee_cents=?,total_cents=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(b.subtotal,b.fee,b.total,destinationId),auditStatement(env.DB,'order_item_transferred','order',orderId,`Item transferido da mesa ${order.table_number} para a mesa ${dest.table_number}`,{item_id:itemId,destination_order_id:destinationId,amount_cents:amount})]);}
      catch(error){if(String(error.message).includes('CHECK constraint failed'))return json({error:'Não foi possível transferir: uma das comandas mudou, possui pagamento, divisão ou desconto. Atualize e confira as contas.'},409);throw error}
      return json({ok:true});
    }
    const splitRows=(await env.DB.prepare(`SELECT id,items_json,total_cents FROM order_bill_splits WHERE order_id=?`).bind(orderId).all()).results||[];
    if(action!=="identify"&&await env.DB.prepare(`SELECT id FROM order_partial_payments WHERE order_id=? AND voided_at IS NULL LIMIT 1`).bind(orderId).first())return json({error:"A comanda possui pagamentos parciais; não é possível alterar ou excluir itens."},409);
    if(splitRows.length&&action!=="identify")return json({error:"Não é possível alterar itens após iniciar a divisão da conta."},409);
    const used=splitRows.reduce((total,split)=>total+JSON.parse(split.items_json||"[]").reduce((sum,entry)=>sum+(int(entry.order_item_id)===itemId?int(entry.quantity):0),0),0);
    if(action==="identify"&&used>=int(item.quantity))return json({error:"Este item já foi pago e não pode mais ser identificado."},409);
    if(action!=="identify"&&int(order.discount_cents))return json({error:"Remova o desconto da conta antes de alterar os itens."},400);
    const label=clean(body?.label,80),quantity=Number(body?.quantity),notes=clean(body?.notes,300);
    if(action==="edit"&&(!Number.isInteger(quantity)||quantity<1||quantity>20))return json({error:"Informe uma quantidade entre 1 e 20."},400);
    if(action==="edit"&&item.table_label&&quantity!==1)return json({error:"Um item identificado representa uma unidade. Para outras unidades, adicione outro item."},400);
    const guard=env.DB.prepare(`INSERT INTO table_item_mutation_guard(valid)
      SELECT CASE WHEN EXISTS (
        SELECT 1 FROM orders o JOIN order_items oi ON oi.order_id=o.id
        WHERE o.id=? AND oi.id=? AND oi.quantity=? AND COALESCE(oi.notes,'')=? AND oi.unit_price_cents=? AND oi.product_name=?
        AND COALESCE((SELECT label FROM table_item_labels WHERE order_item_id=oi.id),'')=? AND o.subtotal_cents=? AND o.total_cents=?
        AND o.channel='counter' AND o.table_number IS NOT NULL AND o.status NOT IN ('concluido','cancelado')
        AND o.payment_status='aberto'
        AND (SELECT COUNT(*) FROM order_bill_splits WHERE order_id=o.id)=(SELECT COUNT(*) FROM json_each(?))
        AND NOT EXISTS (SELECT 1 FROM json_each(?) j WHERE NOT EXISTS (
          SELECT 1 FROM order_bill_splits s WHERE s.order_id=o.id AND s.id=json_extract(j.value,'$.id')
          AND s.items_json=json_extract(j.value,'$.items_json') AND s.total_cents=json_extract(j.value,'$.total_cents')
        ))
      ) THEN 1 ELSE 0 END`).bind(orderId,itemId,item.quantity,item.notes||"",item.unit_price_cents,item.product_name,item.table_label||"",order.subtotal_cents,order.total_cents,JSON.stringify(splitRows),JSON.stringify(splitRows));
    const statements=[guard,env.DB.prepare(`DELETE FROM table_item_mutation_guard`)];
    if(action==="identify"){
      if(label&&int(item.quantity)>1){
        statements.push(env.DB.prepare(`UPDATE order_items SET quantity=quantity-1 WHERE id=? AND order_id=?`).bind(itemId,orderId));
        statements.push(env.DB.prepare(`INSERT INTO order_items (order_id,product_id,product_name,quantity,unit_price_cents,complements_json,notes) SELECT order_id,product_id,product_name,1,unit_price_cents,complements_json,notes FROM order_items WHERE id=? AND order_id=?`).bind(itemId,orderId));
        statements.push(env.DB.prepare(`INSERT INTO table_item_labels(order_item_id,label) SELECT MAX(id),? FROM order_items WHERE order_id=?`).bind(label,orderId));
      }else if(label){
        statements.push(env.DB.prepare(`INSERT INTO table_item_labels(order_item_id,label) VALUES (?,?) ON CONFLICT(order_item_id) DO UPDATE SET label=excluded.label`).bind(itemId,label));
      }else statements.push(env.DB.prepare(`DELETE FROM table_item_labels WHERE order_item_id=?`).bind(itemId));
    }else{
      if(action==="delete")statements.push(env.DB.prepare(`DELETE FROM order_items WHERE id=? AND order_id=?`).bind(itemId,orderId));
      else statements.push(env.DB.prepare(`UPDATE order_items SET quantity=?,notes=? WHERE id=? AND order_id=?`).bind(quantity,notes,itemId,orderId));
      const newSubtotal=Math.max(0,int(order.subtotal_cents)+(action==="delete"?-int(item.quantity)*int(item.unit_price_cents):(quantity-int(item.quantity))*int(item.unit_price_cents)));
      const fee=order.waiter_fee_cents&&order.subtotal_cents?Math.round(newSubtotal*int(order.waiter_fee_cents)/int(order.subtotal_cents)):0;
      const total=newSubtotal+fee+int(order.delivery_fee_cents);
      statements.push(env.DB.prepare(`UPDATE orders SET subtotal_cents=?,waiter_fee_cents=?,total_cents=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(newSubtotal,fee,total,orderId));
      statements.push(auditStatement(env.DB,action==="delete"?"order_item_deleted":"order_item_edited","order",orderId,`Item da comanda ${orderId} ${action==="delete"?"excluído":"alterado"}`,{item_id:itemId,previous_total_cents:order.total_cents,total_cents:total}));
    }
    try { await env.DB.batch(statements); }
    catch(error) {
      if(String(error.message).includes("CHECK constraint failed"))return json({error:"A comanda foi alterada. Atualize e tente novamente."},409);
      throw error;
    }
    return json({ok:true});
  }
  const partialRoute=url.pathname.match(/^\/api\/admin\/orders\/([^/]+)\/partial-payments$/);
  if(partialRoute&&request.method==="GET"){
    const rows=(await env.DB.prepare(`SELECT id,method,amount_cents,received_cents,discount_cents,created_at FROM order_partial_payments WHERE order_id=? AND voided_at IS NULL ORDER BY created_at,id`).bind(partialRoute[1]).all()).results||[];
    return json({payments:rows});
  }
  if(partialRoute&&request.method==="PATCH"){
    const body=await readJson(request),id=clean(body?.id,64);
    if(body?.action!=="void"||!/^[0-9a-f-]{36}$/i.test(id))return json({error:"Pagamento inválido."},400);
    const previous=await env.DB.prepare(`SELECT * FROM order_partial_payments WHERE id=? AND order_id=?`).bind(id,partialRoute[1]).first();
    if(!previous)return json({error:"Pagamento não encontrado."},404);
    if(previous.voided_at)return json({ok:true,already_voided:true});
    const voidedAt=new Date().toISOString(),update=env.DB.prepare(`UPDATE order_partial_payments SET voided_at=? WHERE id=? AND order_id=? AND voided_at IS NULL AND EXISTS(SELECT 1 FROM orders o WHERE o.id=order_id AND o.payment_status='aberto' AND o.status NOT IN ('cancelado','concluido'))`).bind(voidedAt,id,partialRoute[1]);
    const audit=env.DB.prepare(`INSERT INTO audit_log(action_type,entity_type,entity_id,summary,details_json) SELECT 'partial_payment_voided','order',?,'Pagamento parcial removido',? WHERE EXISTS(SELECT 1 FROM order_partial_payments WHERE id=? AND voided_at=?)`).bind(partialRoute[1],JSON.stringify({id,method:previous.method,amount_cents:previous.amount_cents,received_cents:previous.received_cents}),id,voidedAt);
    const [result]=await env.DB.batch([update,audit]);
    if(!result.meta.changes)return json({error:"A comanda ou o pagamento foi alterado. Atualize e tente novamente."},409);
    return json({ok:true});
  }
  if(partialRoute&&request.method==="POST"){
    const body=await readJson(request),id=clean(body?.id,64),method=clean(body?.method,20),amount=int(body?.amount_cents),received=int(body?.received_cents),discount=int(body?.discount_cents);
    if(!/^[0-9a-f-]{36}$/i.test(id)||!["dinheiro","pix","credito","debito"].includes(method)||amount<1||discount<0||received<amount||(method!=="dinheiro"&&received!==amount))return json({error:"Pagamento inválido."},400);
    const previous=await env.DB.prepare(`SELECT * FROM order_partial_payments WHERE id=?`).bind(id).first();
    if(previous){if(previous.voided_at)return json({error:"Este pagamento foi removido."},409);if(previous.order_id!==partialRoute[1]||previous.method!==method||int(previous.amount_cents)!==amount||int(previous.received_cents)!==received||int(previous.discount_cents)!==discount)return json({error:"Identificador de pagamento em uso."},409);return json({ok:true,payment:previous})}
    const insert=env.DB.prepare(`INSERT INTO order_partial_payments(id,order_id,method,amount_cents,received_cents,discount_cents)
      SELECT ?,o.id,?,?,?,? FROM orders o WHERE o.id=? AND o.channel='counter' AND o.table_number IS NOT NULL AND o.status NOT IN ('cancelado','concluido') AND o.payment_status='aberto'
      AND NOT EXISTS(SELECT 1 FROM order_bill_splits WHERE order_id=o.id)
      AND (SELECT COUNT(*) FROM order_partial_payments WHERE order_id=o.id AND voided_at IS NULL)<50
      AND NOT EXISTS(SELECT 1 FROM order_partial_payments WHERE order_id=o.id AND voided_at IS NULL AND discount_cents<>?)
      AND COALESCE((SELECT SUM(amount_cents) FROM order_partial_payments WHERE order_id=o.id AND voided_at IS NULL),0)+? <= o.total_cents-?`).bind(id,method,amount,received,discount,partialRoute[1],discount,amount,discount);
    const audit=env.DB.prepare(`INSERT INTO audit_log(action_type,entity_type,entity_id,summary,details_json) SELECT 'partial_payment_received','order',?,'Pagamento parcial registrado',? WHERE EXISTS(SELECT 1 FROM order_partial_payments WHERE id=?)`).bind(partialRoute[1],JSON.stringify({id,method,amount_cents:amount,received_cents:received}),id);
    const [insertResult]=await env.DB.batch([insert,audit]);
    if(!insertResult.meta.changes)return json({error:"A comanda mudou ou o valor supera o saldo. Atualize e tente novamente."},409);
    const payment=await env.DB.prepare(`SELECT * FROM order_partial_payments WHERE id=?`).bind(id).first();
    return json({ok:true,payment});
  }
  const orderBillSplits=url.pathname.match(/^\/api\/admin\/orders\/([^/]+)\/bill-splits$/);
  if(orderBillSplits&&request.method==="GET"){
    const order=await env.DB.prepare(`SELECT id,total_cents,status,channel,table_number FROM orders WHERE id=?`).bind(orderBillSplits[1]).first();
    if(!order)return json({error:"Pedido nÃ£o encontrado."},404);
    const [itemRows,splitRows]=await Promise.all([
      env.DB.prepare(`SELECT oi.id,oi.product_name,oi.quantity,oi.unit_price_cents,oi.complements_json,tl.label AS table_label FROM order_items oi LEFT JOIN table_item_labels tl ON tl.order_item_id=oi.id WHERE oi.order_id=? ORDER BY oi.id`).bind(order.id).all(),
      env.DB.prepare(`SELECT id,customer_name,items_json,total_cents,created_at FROM order_bill_splits WHERE order_id=? ORDER BY created_at,id`).bind(order.id).all()
    ]);
    const allocated=new Map();
    const splits=(splitRows.results||[]).map(split=>{
      let items=[];try{items=JSON.parse(split.items_json||"[]")}catch{}
      for(const allocation of items)allocated.set(int(allocation.order_item_id),(allocated.get(int(allocation.order_item_id))||0)+int(allocation.quantity));
      return {...split,items};
    });
    const items=(itemRows.results||[]).map(item=>({...item,available_quantity:Math.max(0,int(item.quantity)-int(allocated.get(int(item.id))))}));
    const paidCents=splits.reduce((sum,split)=>sum+int(split.total_cents),0);
    return json({items,splits,total_cents:int(order.total_cents),paid_cents:paidCents,due_cents:Math.max(0,int(order.total_cents)-paidCents)});
  }
  if(orderBillSplits&&request.method==="POST"){
    const body=await readJson(request),order=await env.DB.prepare(`SELECT * FROM orders WHERE id=?`).bind(orderBillSplits[1]).first();
    if(!order)return json({error:"Pedido não encontrado."},404);
    if(order.status==="cancelado"||order.status==="concluido"||order.channel!=="counter"||!order.table_number)return json({error:"A divisão por itens está disponível apenas para comandas ativas de mesa."},400);
    if(order.payment_status==="pago")return json({error:"Esta comanda já foi paga."},400);
    if(await env.DB.prepare(`SELECT id FROM order_partial_payments WHERE order_id=? AND voided_at IS NULL LIMIT 1`).bind(order.id).first())return json({error:"Esta comanda possui pagamentos parciais; conclua pelo recebimento normal."},409);
    const requestedItems=Array.isArray(body?.items)?body.items:[],allocated=new Map();
    if(!requestedItems.length)return json({error:"Selecione ao menos um item."},400);
    for(const allocation of requestedItems){
      const itemId=int(allocation?.order_item_id),quantity=int(allocation?.quantity);
      if(!itemId||quantity<1||allocated.has(itemId))return json({error:"A seleção de itens é inválida."},400);
      allocated.set(itemId,quantity);
    }
    const [itemRows,splitRows,previousPayments]=await Promise.all([
      env.DB.prepare(`SELECT id,product_name,quantity,unit_price_cents FROM order_items WHERE order_id=?`).bind(order.id).all(),
      env.DB.prepare(`SELECT id,items_json,total_cents FROM order_bill_splits WHERE order_id=?`).bind(order.id).all(),
      env.DB.prepare(`SELECT method,amount_cents FROM order_payments WHERE order_id=?`).bind(order.id).all()
    ]);
    const itemsTotal=(itemRows.results||[]).reduce((sum,item)=>sum+int(item.quantity)*int(item.unit_price_cents),0);
    if(itemsTotal!==int(order.total_cents))return json({error:"Esta conta tem desconto ou taxas e não pode ser dividida por itens."},400);
    const itemById=new Map((itemRows.results||[]).map(item=>[int(item.id),item])),used=new Map();
    for(const split of splitRows.results||[]){let values=[];try{values=JSON.parse(split.items_json||"[]")}catch{}for(const value of values)used.set(int(value.order_item_id),(used.get(int(value.order_item_id))||0)+int(value.quantity))}
    const safeItems=[];
    for(const [itemId,quantity] of allocated){
      const item=itemById.get(itemId);
      if(!item)return json({error:"Um dos itens não pertence mais a esta comanda."},400);
      if(quantity>int(item.quantity)-int(used.get(itemId)))return json({error:`A quantidade disponível de ${item.product_name} mudou. Atualize a divisão.`},409);
      safeItems.push({order_item_id:itemId,quantity,product_name:item.product_name,unit_price_cents:int(item.unit_price_cents)});
    }
    const amountCents=safeItems.reduce((sum,item)=>sum+item.quantity*item.unit_price_cents,0),payments=Array.isArray(body?.payments)?body.payments.slice(0,4).map(payment=>({method:paymentMethod(payment?.method),amount_cents:Math.max(0,int(payment?.amount_cents))})).filter(payment=>payment.amount_cents>0):[];
    if(!payments.length||payments.some(payment=>!["dinheiro","pix","credito","debito"].includes(payment.method))||payments.reduce((sum,payment)=>sum+payment.amount_cents,0)!==amountCents)return json({error:"As formas de pagamento devem somar exatamente o valor dos itens selecionados."},400);
    const paidBefore=(splitRows.results||[]).reduce((sum,split)=>sum+int(split.total_cents),0),due=Math.max(0,int(order.total_cents)-paidBefore);
    if(amountCents>due)return json({error:"O valor selecionado ultrapassa o saldo da comanda."},400);
    const cashDue=payments.filter(payment=>payment.method==="dinheiro").reduce((sum,payment)=>sum+payment.amount_cents,0),cashReceived=cashDue?Math.max(0,int(body?.cash_received_cents,cashDue)):0;
    if(cashDue&&cashReceived<cashDue)return json({error:"O valor recebido deve cobrir a parte paga em dinheiro."},400);
    const splitId=crypto.randomUUID(),customerName=clean(body?.customer_name,80),paidAfter=paidBefore+amountCents,fullyPaid=paidAfter>=int(order.total_cents),allPayments=[...(previousPayments.results||[]),...payments],cashPaid=allPayments.filter(payment=>payment.method==="dinheiro").reduce((sum,payment)=>sum+int(payment.amount_cents),0),method="misto",cashReceivedTotal=int(order.cash_received_cents)+(cashDue?cashReceived:0),changeTotal=int(order.change_for_cents)+(cashDue?Math.max(0,cashReceived-cashDue):0);
    const itemSnapshot=JSON.stringify(itemRows.results||[]),splitSnapshot=JSON.stringify(splitRows.results||[]);
    const previousCash=(previousPayments.results||[]).filter(payment=>payment.method==="dinheiro").reduce((sum,payment)=>sum+int(payment.amount_cents),0);
    const statements=[
      env.DB.prepare(`INSERT INTO table_item_mutation_guard(valid) SELECT CASE WHEN EXISTS (
        SELECT 1 FROM orders o WHERE o.id=? AND o.total_cents=? AND o.status=?
        AND o.channel='counter' AND o.table_number=? AND o.payment_status='aberto'
        AND NOT EXISTS(SELECT 1 FROM order_partial_payments WHERE order_id=o.id AND voided_at IS NULL)
        AND o.cash_received_cents IS ? AND o.change_for_cents IS ?
        AND (SELECT COUNT(*) FROM order_items WHERE order_id=o.id)=(SELECT COUNT(*) FROM json_each(?))
        AND NOT EXISTS (SELECT 1 FROM json_each(?) j WHERE NOT EXISTS (
          SELECT 1 FROM order_items i WHERE i.order_id=o.id AND i.id=json_extract(j.value,'$.id')
          AND i.quantity=json_extract(j.value,'$.quantity') AND i.unit_price_cents=json_extract(j.value,'$.unit_price_cents')
          AND i.product_name=json_extract(j.value,'$.product_name')
        ))
        AND (SELECT COUNT(*) FROM order_bill_splits WHERE order_id=o.id)=(SELECT COUNT(*) FROM json_each(?))
        AND NOT EXISTS (SELECT 1 FROM json_each(?) j WHERE NOT EXISTS (
          SELECT 1 FROM order_bill_splits s WHERE s.order_id=o.id AND s.id=json_extract(j.value,'$.id')
          AND s.items_json=json_extract(j.value,'$.items_json') AND s.total_cents=json_extract(j.value,'$.total_cents')
        ))
        AND (SELECT COALESCE(SUM(amount_cents),0) FROM order_payments WHERE order_id=o.id AND method='dinheiro')=?
      ) THEN 1 ELSE 0 END`).bind(order.id,order.total_cents,order.status,order.table_number,order.cash_received_cents??null,order.change_for_cents??null,itemSnapshot,itemSnapshot,splitSnapshot,splitSnapshot,previousCash),
      env.DB.prepare(`DELETE FROM table_item_mutation_guard`),
      env.DB.prepare(`INSERT INTO order_bill_splits (id,order_id,customer_name,items_json,total_cents) VALUES (?,?,?,?,?)`).bind(splitId,order.id,customerName,JSON.stringify(safeItems),amountCents),
      env.DB.prepare(`UPDATE orders SET payment_status=?,status=CASE WHEN ?=1 AND channel=\'counter\' AND table_number IS NOT NULL THEN \'concluido\' ELSE status END,payment_method=?,cash_received_cents=?,change_for_cents=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(fullyPaid?"pago": "aberto",fullyPaid?1:0,method,cashPaid?cashReceivedTotal:order.cash_received_cents,cashPaid?changeTotal:order.change_for_cents,order.id),
      auditStatement(env.DB,"table_bill_split_paid","order",order.id,`Divisão de conta paga na comanda ${order.id}`,{split_id:splitId,customer_name:customerName,items:safeItems,total_cents:amountCents,payments,cash_received_cents:cashReceived||null})
    ];
    for(const payment of payments)statements.push(env.DB.prepare(`INSERT INTO order_payments (order_id,method,amount_cents) VALUES (?,?,?)`).bind(order.id,payment.method,payment.amount_cents));
    try { await env.DB.batch(statements); }
    catch(error) {
      if(String(error.message).includes("CHECK constraint failed"))return json({error:"A comanda foi alterada. Atualize e tente novamente."},409);
      throw error;
    }
    return json({ok:true,split_id:splitId,paid_cents:paidAfter,due_cents:Math.max(0,int(order.total_cents)-paidAfter),payment_status:fullyPaid?"pago":"aberto"},201);
  }
  const orderCancel = url.pathname.match(/^\/api\/admin\/orders\/([^/]+)\/cancel$/);
  if (orderCancel && request.method === "PATCH") {
    if(await env.DB.prepare(`SELECT id FROM order_partial_payments WHERE order_id=? AND voided_at IS NULL LIMIT 1`).bind(orderCancel[1]).first())return json({error:"Esta comanda possui pagamentos parciais registrados; confira o reembolso antes de cancelar."},409);
    const body = await readJson(request); const reason = clean(body?.reason,500);
    if (!reason) return json({ error:"Informe o motivo do cancelamento." },400);
    const result = await env.DB.prepare(`UPDATE orders SET status='cancelado',cancel_reason=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(reason,orderCancel[1]).run();
    if (!result.meta.changes) return json({ error:"Pedido não encontrado." },404);
    await auditStatement(env.DB,"order_cancelled","order",orderCancel[1],`Pedido ${orderCancel[1]} cancelado`,{ reason }).run();
    return json({ ok:true,status:"cancelado",cancel_reason:reason });
  }
  const orderDelete = url.pathname.match(/^\/api\/admin\/orders\/([^/]+)$/);
  if (orderDelete && request.method === "DELETE") {
    const order=await env.DB.prepare(`SELECT * FROM orders WHERE id=?`).bind(orderDelete[1]).first();
    if (!order) return json({ error:"Pedido não encontrado." },404);
    if(order.payment_status==='aberto'&&await env.DB.prepare(`SELECT id FROM order_partial_payments WHERE order_id=? AND voided_at IS NULL LIMIT 1`).bind(order.id).first())return json({error:"Pedido com pagamentos parciais em aberto não pode ser excluído."},409);
    const items=(await env.DB.prepare(`SELECT product_name,quantity,unit_price_cents FROM order_items WHERE order_id=? ORDER BY id`).bind(order.id).all()).results;
    await env.DB.batch([
      auditStatement(env.DB,"order_deleted","order",order.id,`Pedido ${order.id} excluído do histórico`,{ customer_name:order.customer_name,total_cents:order.total_cents,status:order.status,created_at:order.created_at,items }),
      env.DB.prepare(`DELETE FROM print_jobs WHERE order_id=?`).bind(order.id),
      env.DB.prepare(`DELETE FROM order_bill_splits WHERE order_id=?`).bind(order.id),
      env.DB.prepare(`DELETE FROM fiado WHERE order_id=?`).bind(order.id),
      env.DB.prepare(`DELETE FROM order_payments WHERE order_id=?`).bind(order.id),
      env.DB.prepare(`DELETE FROM order_items WHERE order_id=?`).bind(order.id),
      env.DB.prepare(`DELETE FROM orders WHERE id=?`).bind(order.id)
    ]);
    return json({ ok:true,id:order.id });
  }
  const orderStatus = url.pathname.match(/^\/api\/admin\/orders\/([^/]+)$/);
  if (orderStatus && request.method === "PATCH") {
    const body = await readJson(request); const status = clean(body?.status, 30);
    if (!ORDER_STATUSES.has(status)) return json({ error: "Status inválido." }, 400);
    if (status === "cancelado") return json({ error:"Use o botão Cancelar e informe o motivo." },400);
    if(status==='concluido'&&await env.DB.prepare(`SELECT id FROM order_partial_payments WHERE order_id=? AND voided_at IS NULL LIMIT 1`).bind(orderStatus[1]).first())return json({error:"Finalize o recebimento dos pagamentos parciais antes de concluir."},409);
    const previous=await env.DB.prepare(`SELECT status FROM orders WHERE id=?`).bind(orderStatus[1]).first();
    if (!previous) return json({ error:"Pedido não encontrado." },404);
    await env.DB.batch([
      env.DB.prepare(`UPDATE orders SET status=?, cancel_reason='', updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(status,orderStatus[1]),
      auditStatement(env.DB,"order_status_changed","order",orderStatus[1],`Pedido ${orderStatus[1]} alterado para ${statusLabelForAudit(status)}`,{ from:previous.status,to:status })
    ]);
    return json({ ok:true, status });
  }
  const orderReceipt = url.pathname.match(/^\/api\/admin\/orders\/([^/]+)\/print-receipt$/);
  if (orderReceipt && request.method === "POST") {
    const order = await env.DB.prepare(`SELECT id FROM orders WHERE id=?`).bind(orderReceipt[1]).first();
    if (!order) return json({ error:"Pedido não encontrado." },404);
    const settings = await env.DB.prepare(`SELECT reception_printer,print_bridge_key FROM settings WHERE id=1`).first();
    if (!clean(settings?.reception_printer,120)) return json({ error:"Informe a impressora do caixa nas configurações." },400);
    await env.DB.batch([
      env.DB.prepare(`INSERT INTO print_jobs (order_id,target,status) VALUES (?,'customer','pending')`).bind(order.id),
      auditStatement(env.DB,"receipt_printed","order",order.id,`Cupom do cliente do pedido ${order.id} enviado para impressão`,{})
    ]);
    return json({ ok:true });
  }
  const orderReprint = url.pathname.match(/^\/api\/admin\/orders\/([^/]+)\/reprint$/);
  if (orderReprint && request.method === "POST") {
    const order = await env.DB.prepare(`SELECT id FROM orders WHERE id=?`).bind(orderReprint[1]).first();
    if (!order) return json({ error:"Pedido não encontrado." },404);
    const settings = await env.DB.prepare(`SELECT auto_print_enabled,reception_printer,kitchen_printer,print_copies FROM settings WHERE id=1`).first();
    if (!settings.auto_print_enabled) return json({ error:"Ative a impressão automática nas configurações antes de reimprimir." },400);
    if (!settings.reception_printer && !settings.kitchen_printer) return json({ error:"Informe pelo menos uma impressora nas configurações." },400);
    const copies=Math.max(1,Math.min(5,int(settings.print_copies,1))),statements=[];
    if (settings.reception_printer) for (let copy=0;copy<copies;copy++) statements.push(env.DB.prepare(`INSERT INTO print_jobs (order_id,target,status) VALUES (?,'reception','pending')`).bind(order.id));
    if (settings.kitchen_printer && settings.kitchen_printer !== settings.reception_printer) for (let copy=0;copy<copies;copy++) statements.push(env.DB.prepare(`INSERT INTO print_jobs (order_id,target,status) VALUES (?,'kitchen','pending')`).bind(order.id));
    statements.push(auditStatement(env.DB,"order_reprinted","order",order.id,`Comanda do pedido ${order.id} enviada novamente`,{ copies,targets:[settings.reception_printer?"reception":null,settings.kitchen_printer&&settings.kitchen_printer!==settings.reception_printer?"kitchen":null].filter(Boolean) }));
    await env.DB.batch(statements);
    return json({ ok:true });
  }
  const orderPayment = url.pathname.match(/^\/api\/admin\/orders\/([^/]+)\/payment$/);
  if (orderPayment && request.method === "PATCH") {
    const body = await readJson(request); const order = await env.DB.prepare(`SELECT o.*,s.waiter_fee_enabled,s.waiter_fee_percent,s.employee_discount_percent,EXISTS(SELECT 1 FROM order_bill_splits b WHERE b.order_id=o.id) AS has_bill_split FROM orders o LEFT JOIN settings s ON s.id=1 WHERE o.id=?`).bind(orderPayment[1]).first();
    if (!order) return json({ error:"Pedido não encontrado." },404);
    if(order.has_bill_split)return json({error:"Esta comanda jÃ¡ possui pagamentos divididos por item. Continue pelo botÃ£o Dividir conta."},409);
    const paymentStatus = clean(body?.payment_status,20) === "aberto" ? "aberto" : "pago";
    const applyWaiterFee = paymentStatus === "pago" && order.channel === "counter" && bool(body?.apply_waiter_fee) && order.waiter_fee_enabled;
    const waiterFee = applyWaiterFee ? Math.round((order.subtotal_cents || 0) * order.waiter_fee_percent / 100) : 0;
    const grossTotal = (order.subtotal_cents || 0) + (order.delivery_fee_cents || 0) + waiterFee;
    const isEmployee=paymentStatus==="pago"&&bool(body?.employee_discount),discountMode=clean(body?.discount_mode,20),discountType=isEmployee?"funcionario":(discountMode==="percent"?"percent":(discountMode==="amount"?"amount":""));
    const discountCents=paymentStatus!=="pago"?0:Math.min(grossTotal,isEmployee?Math.round(grossTotal*Math.max(0,Math.min(100,int(order.employee_discount_percent)))/100):discountType==="percent"?Math.round(grossTotal*Math.max(0,Math.min(100,Number(body?.discount_percent)||0))/100):discountType==="amount"?Math.max(0,int(body?.discount_amount_cents)):0);
    const total = Math.max(0,grossTotal-discountCents);
    if(Array.isArray(body?.payments)&&body.payments.length>50)return json({error:"Limite de 50 pagamentos por comanda."},400);
    const requestedPayments = Array.isArray(body?.payments) ? body.payments.map(payment=>({ method:paymentMethod(payment?.method), amount_cents:Math.max(0,int(payment?.amount_cents)) })).filter(payment=>payment.amount_cents>0) : [];
    const savedPartials=(await env.DB.prepare(`SELECT id,method,amount_cents,received_cents,discount_cents FROM order_partial_payments WHERE order_id=? AND voided_at IS NULL ORDER BY created_at,id`).bind(order.id).all()).results||[];
    if(savedPartials.length||(Array.isArray(body?.partial_ids)&&body.partial_ids.length)){
      if(paymentStatus!=="pago"||savedPartials.some(p=>int(p.discount_cents)!==discountCents))return json({error:"Com pagamentos parciais registrados, finalize com o desconto original."},409);
      const supplied=Array.isArray(body?.partial_ids)?body.partial_ids.map(String):[];
      if(supplied.length!==savedPartials.length||new Set(supplied).size!==savedPartials.length||requestedPayments.length!==savedPartials.length||supplied.some((id,i)=>{const p=savedPartials.find(row=>row.id===id);return !p||p.method!==requestedPayments[i].method||int(p.amount_cents)!==requestedPayments[i].amount_cents}))return json({error:"Os pagamentos mudaram. Feche e abra a comanda novamente."},409);
      if(int(body?.cash_received_cents)!==savedPartials.filter(p=>p.method==='dinheiro').reduce((sum,p)=>sum+int(p.received_cents),0))return json({error:"Os valores de dinheiro mudaram. Atualize a comanda."},409);
    }
    const splitPayment = new Set(requestedPayments.map(payment=>payment.method)).size > 1;
    const method = splitPayment ? "misto" : (requestedPayments[0]?.method || (body?.payment_method ? paymentMethod(body.payment_method) : order.payment_method));
    const cashDue = method === "dinheiro" ? total : requestedPayments.filter(payment=>payment.method==="dinheiro").reduce((sum,payment)=>sum+payment.amount_cents,0);
    const cashReceived = paymentStatus === "pago" && cashDue > 0 ? (body?.cash_received_cents == null ? cashDue : Math.max(0,int(body.cash_received_cents))) : null;
    if (paymentStatus === "pago" && requestedPayments.length && requestedPayments.reduce((sum,payment)=>sum+payment.amount_cents,0) !== total) return json({ error:"As formas de pagamento devem somar exatamente o total da conta." },400);
    if (paymentStatus === "pago" && cashDue > 0 && cashReceived < cashDue) return json({ error:"O valor informado deve ser igual ou maior que a parte em dinheiro." },400);
    const change = paymentStatus === "pago" && cashDue > 0 ? cashReceived - cashDue : null;
    const statements = [env.DB.prepare(`UPDATE orders SET payment_status=?,status=CASE WHEN ?="pago" AND channel=\'counter\' AND table_number IS NOT NULL THEN \'concluido\' ELSE status END,payment_method=?,waiter_fee_cents=?,total_cents=?,discount_cents=?,discount_type=?,employee_discount=?,cash_received_cents=?,change_for_cents=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(paymentStatus,paymentStatus,method,waiterFee,total,discountCents,discountType,isEmployee?1:0,cashReceived,change,orderPayment[1]),env.DB.prepare(`DELETE FROM order_payments WHERE order_id=?`).bind(orderPayment[1])];
    if(order.channel==='counter'&&order.table_number&&paymentStatus==='pago'){const ids=JSON.stringify(savedPartials.map(p=>p.id));statements.unshift(env.DB.prepare(`INSERT INTO table_item_mutation_guard(valid) SELECT CASE WHEN EXISTS(SELECT 1 FROM orders WHERE id=? AND payment_status='aberto' AND total_cents=?) AND (SELECT COUNT(*) FROM order_partial_payments WHERE order_id=? AND voided_at IS NULL)=json_array_length(?) AND NOT EXISTS(SELECT 1 FROM json_each(?) j WHERE NOT EXISTS(SELECT 1 FROM order_partial_payments p WHERE p.order_id=? AND p.voided_at IS NULL AND p.id=j.value)) THEN 1 ELSE 0 END`).bind(order.id,order.total_cents,order.id,ids,ids,order.id),env.DB.prepare(`DELETE FROM table_item_mutation_guard`));}
    if (paymentStatus === "pago" && requestedPayments.length) for (const payment of requestedPayments) statements.push(env.DB.prepare(`INSERT INTO order_payments (order_id,method,amount_cents) VALUES (?,?,?)`).bind(orderPayment[1],payment.method,payment.amount_cents));
    statements.push(auditStatement(env.DB,paymentStatus==="pago"?"payment_received":"payment_reopened","order",order.id,paymentStatus==="pago"?`Pagamento do pedido ${order.id} recebido`:`Pagamento do pedido ${order.id} deixado em aberto`,{ payment_method:method,total_cents:total,waiter_fee_cents:waiterFee,discount_cents:discountCents,discount_type:discountType,employee_discount:isEmployee,payments:requestedPayments }));
    try{await env.DB.batch(statements)}catch(error){if(String(error.message).includes('CHECK constraint failed'))return json({error:"Os pagamentos mudaram. Atualize a comanda e tente novamente."},409);throw error}
    return json({ ok:true,payment_status:paymentStatus,payment_method:method,waiter_fee_cents:waiterFee,total_cents:total,discount_cents:discountCents,discount_type:discountType,cash_received_cents:cashReceived,change_for_cents:change,payments:requestedPayments });
  }
  if (url.pathname === "/api/admin/fiado" && request.method === "GET") {
    await ensureFiadoTable(env.DB);
    const rows=(await env.DB.prepare(`SELECT * FROM fiado ORDER BY CASE status WHEN 'aberto' THEN 0 ELSE 1 END,datetime(created_at) DESC,id DESC LIMIT 500`).all()).results||[];
    const open=rows.filter(row=>row.status==="aberto");
    return json({ rows, summary:{ open_count:open.length, open_cents:open.reduce((sum,row)=>sum+Math.max(0,int(row.amount_cents)-int(row.paid_cents)),0) } });
  }
  const fiadoOrder=url.pathname.match(/^\/api\/admin\/orders\/([^/]+)\/fiado$/);
  if (fiadoOrder && request.method === "POST") {
    const body=await readJson(request),order=await env.DB.prepare(`SELECT * FROM orders WHERE id=?`).bind(fiadoOrder[1]).first();
    if(!order)return json({error:"Pedido não encontrado."},404);
    if(order.status==="cancelado")return json({error:"Pedido cancelado não pode virar fiado."},409);
    if(order.payment_status==="pago")return json({error:"Este pedido já está pago."},409);
    if(await env.DB.prepare(`SELECT id FROM order_partial_payments WHERE order_id=? AND voided_at IS NULL LIMIT 1`).bind(order.id).first())return json({error:"A comanda possui pagamentos parciais; conclua o pagamento normalmente."},409);
    if(await env.DB.prepare(`SELECT id FROM order_bill_splits WHERE order_id=? LIMIT 1`).bind(order.id).first())return json({error:"Esta comanda já possui pagamentos divididos por item. Continue pelo botão Dividir conta."},409);
    await ensureFiadoTable(env.DB);
    const total=Math.max(0,int(order.total_cents)),parts=(Array.isArray(body?.payments)?body.payments:[]).map(part=>({method:paymentMethod(part?.method),amount_cents:Math.max(0,int(part?.amount_cents))})).filter(part=>part.amount_cents>0),received=parts.length?parts.reduce((sum,part)=>sum+part.amount_cents,0):Math.max(0,int(body?.received_cents));
    if(received>=total)return json({error:"O valor recebido deve ser menor que o total do pedido."},400);
    const method=paymentMethod(body?.payment_method||order.payment_method),name=clean(body?.customer_name,100)||clean(order.customer_name,100)||"Cliente",phone=clean(body?.phone,30)||clean(order.phone,30);
    const statements=[
      env.DB.prepare(`UPDATE orders SET payment_status='pago',payment_method=?,total_cents=?,cash_received_cents=?,change_for_cents=NULL,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(new Set(parts.map(part=>part.method)).size>1?"misto":parts.length?parts[0].method:method,received,(parts.length?parts.filter(part=>part.method==="dinheiro").reduce((sum,part)=>sum+part.amount_cents,0):method==="dinheiro"?received:0)||null,order.id),
      env.DB.prepare(`DELETE FROM order_payments WHERE order_id=?`).bind(order.id)
    ];
    if(parts.length)for(const part of parts)statements.push(env.DB.prepare(`INSERT INTO order_payments (order_id,method,amount_cents) VALUES (?,?,?)`).bind(order.id,part.method,part.amount_cents));else if(received>0)statements.push(env.DB.prepare(`INSERT INTO order_payments (order_id,method,amount_cents) VALUES (?,?,?)`).bind(order.id,method,received));
    statements.push(env.DB.prepare(`INSERT INTO fiado (branch_id,order_id,customer_name,phone,amount_cents,original_total_cents,original_method,notes) VALUES (?,?,?,?,?,?,?,?)`).bind(order.branch_id||"acailandia",order.id,name,phone,total-received,total,method,clean(body?.notes,300)));
    statements.push(auditStatement(env.DB,"fiado_created","order",order.id,`Pedido ${order.id} fechado com fiado de ${total-received} centavos`,{total_cents:total,received_cents:received,fiado_cents:total-received,payment_method:method}));
    await env.DB.batch(statements);
    return json({ok:true,fiado_cents:total-received,received_cents:received});
  }
  const fiadoPay=url.pathname.match(/^\/api\/admin\/fiado\/(\d+)\/pay$/);
  if (fiadoPay && request.method === "POST") {
    await ensureFiadoTable(env.DB);
    const body=await readJson(request),row=await env.DB.prepare(`SELECT * FROM fiado WHERE id=?`).bind(fiadoPay[1]).first();
    if(!row)return json({error:"Fiado não encontrado."},404);
    const remaining=Math.max(0,int(row.amount_cents)-int(row.paid_cents));
    if(row.status!=="aberto"||!remaining)return json({error:"Este fiado já foi quitado."},409);
    const requested=Math.max(0,int(body?.amount_cents)),amount=Math.min(remaining,requested||remaining),method=paymentMethod(body?.payment_method),paid=int(row.paid_cents)+amount,settled=paid>=int(row.amount_cents);
    const statements=[env.DB.prepare(`UPDATE fiado SET paid_cents=?,status=?,paid_at=CASE WHEN ?=1 THEN CURRENT_TIMESTAMP ELSE paid_at END WHERE id=?`).bind(paid,settled?"pago":"aberto",settled?1:0,row.id)];
    const session=method==="dinheiro"?await env.DB.prepare(`SELECT id FROM cash_register_sessions WHERE branch_id=? AND status='open' ORDER BY id DESC LIMIT 1`).bind(row.branch_id).first():null;
    if(session)statements.push(env.DB.prepare(`INSERT INTO cash_register_entries (session_id,branch_id,entry_type,amount_cents,reason) VALUES (?,?,'in',?,?)`).bind(session.id,row.branch_id,amount,`Fiado recebido - pedido ${row.order_id}`));
    statements.push(auditStatement(env.DB,"fiado_paid","fiado",String(row.id),`Recebimento de fiado do pedido ${row.order_id}`,{amount_cents:amount,payment_method:method,settled}));
    await env.DB.batch(statements);
    return json({ok:true,paid_cents:paid,status:settled?"pago":"aberto"});
  }
  if (url.pathname === "/api/admin/products" && request.method === "GET") return json(await getCatalog(env,true));
  if(url.pathname==="/api/admin/fiscal/setup"&&request.method==="GET")return json(await fiscalSetup(env.DB));
  if(url.pathname==="/api/admin/fiscal/config"&&request.method==="PATCH"){
    const current=await env.DB.prepare(`SELECT * FROM fiscal_config WHERE id=1`).first(),body=await readJson(request),environment=body?.environment==="production"?"production":"homologation";
    const homologation=clean(body?.token_homologation,300)||current.token_homologation,production=clean(body?.token_production,300)||current.token_production,csc=clean(body?.csc_token,300)||current.csc_token;
    await env.DB.prepare(`UPDATE fiscal_config SET environment=?,enabled=?,token_homologation=?,token_production=?,cnpj=?,legal_name=?,trade_name=?,state_registration=?,tax_regime=?,series=?,csc_id=?,csc_token=?,municipality_code=?,default_cfop=?,default_csosn=?,default_pis_cst=?,default_cofins_cst=?,updated_at=CURRENT_TIMESTAMP WHERE id=1`).bind(environment,bool(body?.enabled)?1:0,homologation,production,digits(body?.cnpj??current.cnpj,14),clean(body?.legal_name??current.legal_name,160),clean(body?.trade_name??current.trade_name,160),digits(body?.state_registration??current.state_registration,20),["1","2","3"].includes(String(body?.tax_regime))?String(body.tax_regime):current.tax_regime,digits(body?.series??current.series,3)||"1",digits(body?.csc_id??current.csc_id,6),csc,digits(body?.municipality_code??current.municipality_code,7),digits(body?.default_cfop??current.default_cfop,4)||"5102",digits(body?.default_csosn??current.default_csosn,3)||"102",digits(body?.default_pis_cst??current.default_pis_cst,2)||"49",digits(body?.default_cofins_cst??current.default_cofins_cst,2)||"49").run(); return json({ok:true});
  }
  const fiscalProduct=url.pathname.match(/^\/api\/admin\/fiscal\/products\/(\d+)$/);
  if(fiscalProduct&&request.method==="PATCH"){const body=await readJson(request),ncm=digits(body?.ncm,8);if(ncm&&ncm.length!==8)return json({error:"O NCM deve ter exatamente 8 números."},400);await env.DB.prepare(`INSERT INTO product_fiscal (product_id,ncm,cest,cfop,csosn,pis_cst,cofins_cst,unit,origin,updated_at) VALUES (?,?,?,?,?,?,?,?,?,CURRENT_TIMESTAMP) ON CONFLICT(product_id) DO UPDATE SET ncm=excluded.ncm,cest=excluded.cest,cfop=excluded.cfop,csosn=excluded.csosn,pis_cst=excluded.pis_cst,cofins_cst=excluded.cofins_cst,unit=excluded.unit,origin=excluded.origin,updated_at=CURRENT_TIMESTAMP`).bind(fiscalProduct[1],ncm,digits(body?.cest,7),digits(body?.cfop,4),digits(body?.csosn,3),digits(body?.pis_cst,2),digits(body?.cofins_cst,2),clean(body?.unit||"UN",6).toUpperCase(),digits(body?.origin,1)||"0").run();return json({ok:true});}
  if(url.pathname==="/api/admin/acai-complements"&&request.method==="POST"){const body=await readJson(request),group=clean(body?.group_id,20),name=clean(body?.name,80);if(!ACAI_COMPLEMENT_GROUPS.has(group)||!name)return json({error:"Informe o grupo e o nome do complemento."},400);const next=await env.DB.prepare(`SELECT COALESCE(MAX(sort_order),0)+1 AS value FROM acai_complements`).first(),result=await env.DB.prepare(`INSERT INTO acai_complements (group_id,name,price_cents,sort_order,is_active) VALUES (?,?,?,?,1)`).bind(group,name,group==="extra"?Math.max(0,int(body?.price_cents)):0,int(next?.value)).run();await clearCatalogCache();return json({ok:true,id:result.meta.last_row_id},201);}
  const acaiComplementRoute=url.pathname.match(/^\/api\/admin\/acai-complements\/(\d+)$/);
  if(acaiComplementRoute&&request.method==="PATCH"){const current=await env.DB.prepare(`SELECT * FROM acai_complements WHERE id=?`).bind(acaiComplementRoute[1]).first(),body=await readJson(request);if(!current)return json({error:"Complemento não encontrado."},404);const group=body?.group_id==null?current.group_id:clean(body.group_id,20),name=body?.name==null?current.name:clean(body.name,80);if(!ACAI_COMPLEMENT_GROUPS.has(group)||!name)return json({error:"Informe o grupo e o nome do complemento."},400);await env.DB.prepare(`UPDATE acai_complements SET group_id=?,name=?,price_cents=?,is_active=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(group,name,group==="extra"?Math.max(0,int(body?.price_cents,current.price_cents)):0,body?.is_active==null?int(current.is_active):(bool(body.is_active)?1:0),acaiComplementRoute[1]).run();await clearCatalogCache();return json({ok:true});}
  if(acaiComplementRoute&&request.method==="DELETE"){await env.DB.prepare(`DELETE FROM acai_complements WHERE id=?`).bind(acaiComplementRoute[1]).run();await clearCatalogCache();return json({ok:true});}
  if (url.pathname === "/api/admin/products" && request.method === "POST") {
    try {
      const input = await productInput(request,env);
      if (!input.name || !input.category || input.price_cents <= 0) return json({ error:"Informe nome, categoria e preço válido." },400);
      if (input.is_promo && (!input.old_price_cents || input.old_price_cents <= input.price_cents)) return json({ error:"O valor original deve ser maior que o valor da promoção." },400);
      const next = await env.DB.prepare(`SELECT COALESCE(MAX(sort_order),0)+1 AS value FROM products`).first();
      const result = await env.DB.prepare(`INSERT INTO products (category,name,description,price_cents,old_price_cents,image_url,is_featured,is_promo,is_available,sort_order,complements_json,enable_acai_complements,enable_acai_extras,enable_flavors,flavors_json,selected_complement_ids_json) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`).bind(input.category,input.name,input.description,input.price_cents,input.old_price_cents,input.image_url,input.is_featured,input.is_promo,input.is_available,next.value,input.complements_json,input.enable_acai_complements,input.enable_acai_extras,input.enable_flavors,input.flavors_json,input.selected_complement_ids_json).run();
      await auditStatement(env.DB,"product_created","product",String(result.meta.last_row_id),`Produto ${input.name} cadastrado`,{ category:input.category,price_cents:input.price_cents }).run();
      await clearCatalogCache();
      return json({ ok:true,id:result.meta.last_row_id },201);
    } catch (error) { return json({ error:error.message || "Não foi possível cadastrar o produto." },400); }
  }
  const product = url.pathname.match(/^\/api\/admin\/products\/(\d+)$/);
  if (product && request.method === "DELETE") {
    const current=await env.DB.prepare(`SELECT id,name,category,price_cents FROM products WHERE id=?`).bind(product[1]).first();
    if(!current)return json({error:"Produto não encontrado."},404);
    try {
      // Tombstone the product before deletion so startup seeds cannot recreate it.
      await env.DB.prepare(`CREATE TABLE IF NOT EXISTS deleted_products (product_id INTEGER PRIMARY KEY,category TEXT NOT NULL,name TEXT NOT NULL,deleted_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP)`).run();
      await env.DB.batch([
        env.DB.prepare(`INSERT OR IGNORE INTO deleted_products (product_id,category,name) VALUES (?,?,?)`).bind(product[1],current.category,current.name),
        env.DB.prepare(`UPDATE order_items SET product_id=NULL WHERE product_id=?`).bind(product[1]),
        env.DB.prepare(`DELETE FROM product_fiscal WHERE product_id=?`).bind(product[1]),
        env.DB.prepare(`DELETE FROM products WHERE id=?`).bind(product[1])
      ]);
      await auditStatement(env.DB,"product_deleted","product",product[1],`Produto ${current.name} excluído`,{name:current.name,category:current.category,price_cents:current.price_cents}).run();
      await clearCatalogCache();
      return json({ok:true,id:Number(product[1]),name:current.name});
    } catch (error) {
      return json({error:error.message || "Não foi possível excluir o produto."},400);
    }
  }
  if (product && request.method === "PATCH") {
    const current = await env.DB.prepare(`SELECT * FROM products WHERE id=?`).bind(product[1]).first();
    if (!current) return json({ error: "Produto não encontrado." }, 404);
    try {
      const input = await productInput(request,env,current);
      if (!input.name || !input.category || input.price_cents <= 0) return json({ error:"Informe nome, categoria e preço válido." },400);
      if (input.is_promo && (!input.old_price_cents || input.old_price_cents <= input.price_cents)) return json({ error:"O valor original deve ser maior que o valor da promoção." },400);
      await env.DB.prepare(`UPDATE products SET category=?,name=?,description=?,price_cents=?,old_price_cents=?,image_url=?,is_featured=?,is_promo=?,is_available=?,complements_json=?,enable_acai_complements=?,enable_acai_extras=?,enable_flavors=?,flavors_json=?,selected_complement_ids_json=?,updated_at=CURRENT_TIMESTAMP WHERE id=?`).bind(input.category,input.name,input.description,input.price_cents,input.old_price_cents,input.image_url,input.is_featured,input.is_promo,input.is_available,input.complements_json,input.enable_acai_complements,input.enable_acai_extras,input.enable_flavors,input.flavors_json,input.selected_complement_ids_json,product[1]).run();
      await auditStatement(env.DB,"product_updated","product",product[1],`Produto ${input.name} atualizado`,{ category:input.category,price_cents:input.price_cents,is_available:Boolean(input.is_available) }).run();
      await clearCatalogCache();
    } catch (error) { return json({ error:error.message || "Não foi possível editar o produto." },400); }
    return json({ ok:true });
  }
  if (url.pathname === "/api/admin/categories/order" && request.method === "PATCH") {
    const body = await readJson(request);
    const existing = (await env.DB.prepare(`SELECT DISTINCT category FROM products`).all()).results.map(row => row.category);
    const requested = (Array.isArray(body?.categories) ? body.categories : []).map(value => clean(value,80)).filter((value,index,list) => value && existing.includes(value) && list.indexOf(value)===index);
    const categories = [...requested,...existing.filter(value => !requested.includes(value))];
    await env.DB.prepare(`UPDATE settings SET category_order_json=?,updated_at=CURRENT_TIMESTAMP WHERE id=1`).bind(JSON.stringify(categories)).run();
    await clearCatalogCache();
    return json({ ok:true,categories });
  }
  if (url.pathname === "/api/admin/revenue" && request.method === "GET") {
    const branchId=url.searchParams.get("branch")||"";
    return json(await revenueReport(env,url,BRANCHES[branchId]?branchId:""));
  }
  if (url.pathname === "/api/admin/print-status" && request.method === "GET") {
    const settings = await env.DB.prepare(`SELECT auto_print_enabled,reception_printer,kitchen_printer,print_bridge_key,print_copies FROM settings WHERE id=1`).first();
    const counts = await env.DB.prepare(`SELECT SUM(CASE WHEN status IN ('pending','failed','processing') THEN 1 ELSE 0 END) AS pending,SUM(CASE WHEN status='printed' THEN 1 ELSE 0 END) AS printed FROM print_jobs`).first();
    return json({ enabled:Boolean(settings.auto_print_enabled),configured:Boolean(settings.print_bridge_key&&(settings.reception_printer||settings.kitchen_printer)),reception_printer:settings.reception_printer,kitchen_printer:settings.kitchen_printer,print_copies:Math.max(1,int(settings.print_copies,1)),pending:counts.pending||0,printed:counts.printed||0 });
  }
  if (url.pathname === "/api/admin/print-bridge.ps1" && request.method === "GET") {
    const settings = await env.DB.prepare(`SELECT * FROM settings WHERE id=1`).first();
    if (!settings.print_bridge_key || (!settings.reception_printer && !settings.kitchen_printer)) return json({ error:"Configure a chave e pelo menos uma impressora antes de baixar." },400);
    return new Response(bridgeScript(settings,url.origin),{headers:{"content-type":"text/plain; charset=utf-8","content-disposition":"attachment; filename=conector-impressao-acaiteria.ps1","cache-control":"no-store"}});
  }
  if (url.pathname === "/api/admin/print-bridge-installer.bat" && request.method === "GET") {
    const settings = await env.DB.prepare(`SELECT * FROM settings WHERE id=1`).first();
    if (!settings.print_bridge_key || (!settings.reception_printer && !settings.kitchen_printer)) return json({ error:"Configure a chave e pelo menos uma impressora antes de baixar." },400);
    return new Response(bridgeInstaller(settings,url.origin),{headers:{"content-type":"application/octet-stream","content-disposition":"attachment; filename=Instalar-Impressora-Acailandia.bat","cache-control":"no-store"}});
  }
  if (url.pathname === "/api/admin/fiado-message" && request.method === "PATCH") {
    const body = await readJson(request),message = String(body?.fiado_message ?? "").replace(/\r\n/g, "\n").trim().slice(0, 1000);
    await env.DB.prepare(`UPDATE settings SET fiado_message=?,updated_at=CURRENT_TIMESTAMP WHERE id=1`).bind(message).run();
    await clearCatalogCache();
    return json({ ok:true, fiado_message:message });
  }
  if (url.pathname === "/api/admin/whatsapp-message" && request.method === "PATCH") {
    const body = await readJson(request),message = String(body?.whatsapp_message ?? "").replace(/\r\n/g, "\n").trim().slice(0, 1000);
    await env.DB.prepare(`UPDATE settings SET whatsapp_message=?,updated_at=CURRENT_TIMESTAMP WHERE id=1`).bind(message).run();
    await clearCatalogCache();
    return json({ ok:true, whatsapp_message:message });
  }
  if (url.pathname === "/api/admin/settings" && request.method === "PATCH") {
    const body = await readJson(request); const current = await env.DB.prepare(`SELECT * FROM settings WHERE id=1`).first();
    const bridgeKey = body.print_bridge_key == null || clean(body.print_bridge_key,100)==="" ? current.print_bridge_key : clean(body.print_bridge_key,100);
    const pedeaiToken = body.pedeai_api_token == null || clean(body.pedeai_api_token,500)==="" ? current.pedeai_api_token : clean(body.pedeai_api_token,500);
    const pedeaiWebhookSecret = body.pedeai_webhook_secret == null || clean(body.pedeai_webhook_secret,500)==="" ? current.pedeai_webhook_secret : clean(body.pedeai_webhook_secret,500);
    if (bridgeKey && bridgeKey.length < 16) return json({ error:"A chave de impressão deve ter pelo menos 16 caracteres." },400);
    const neighborhoodFees = deliveryRules(body.delivery_neighborhood_fees == null ? current.delivery_neighborhood_fees_json : body.delivery_neighborhood_fees);
    const printCopies=Math.max(1,Math.min(5,int(body.print_copies,current.print_copies||1))),featuredProductLimit=Math.max(1,Math.min(30,int(body.featured_product_limit,current.featured_product_limit||15))),selfServicePrice=Math.max(1,Math.min(100000,int(body.self_service_price_per_kg_cents,current.self_service_price_per_kg_cents||3000))),employeeDiscountPercent=Math.max(0,Math.min(100,Number(body.employee_discount_percent??current.employee_discount_percent)||0));
    await env.DB.batch([
      env.DB.prepare(`UPDATE settings SET is_open=?,closing_time=?,minimum_order_cents=?,delivery_fee_cents=0,delivery_eta=?,pickup_eta=?,phone=?,address=?,table_count=?,featured_product_limit=?,self_service_price_per_kg_cents=?,waiter_fee_enabled=?,waiter_fee_percent=?,employee_discount_percent=?,delivery_neighborhood_fees_json=?,delivery_surcharge_enabled=?,delivery_surcharge_percent=?,delivery_surcharge_label=?,auto_print_enabled=?,reception_printer=?,kitchen_printer=?,print_bridge_key=?,print_copies=?,pedeai_enabled=?,pedeai_environment=?,pedeai_store_id=?,pedeai_client_id=?,pedeai_api_base_url=?,pedeai_api_token=?,pedeai_webhook_secret=?,updated_at=CURRENT_TIMESTAMP WHERE id=1`).bind(
        body.is_open == null ? current.is_open : (bool(body.is_open) ? 1 : 0), clean(body.closing_time,10)||current.closing_time, Math.max(0,int(body.minimum_order_cents,current.minimum_order_cents)), clean(body.delivery_eta,30)||current.delivery_eta, clean(body.pickup_eta,30)||current.pickup_eta, clean(body.phone,30)||current.phone, clean(body.address,240)||current.address, Math.max(0,Math.min(200,int(body.table_count,current.table_count))),featuredProductLimit,selfServicePrice, body.waiter_fee_enabled == null ? current.waiter_fee_enabled : (bool(body.waiter_fee_enabled)?1:0), Math.max(0,Math.min(30,int(body.waiter_fee_percent,current.waiter_fee_percent))),employeeDiscountPercent, JSON.stringify(neighborhoodFees), body.delivery_surcharge_enabled == null ? current.delivery_surcharge_enabled : (bool(body.delivery_surcharge_enabled)?1:0), Math.max(0,Math.min(100,int(body.delivery_surcharge_percent,current.delivery_surcharge_percent))), clean(body.delivery_surcharge_label,80)||current.delivery_surcharge_label||"Acréscimo em dias chuvosos", body.auto_print_enabled == null ? current.auto_print_enabled : (bool(body.auto_print_enabled)?1:0), body.reception_printer == null ? current.reception_printer : clean(body.reception_printer,120), body.kitchen_printer == null ? current.kitchen_printer : clean(body.kitchen_printer,120), bridgeKey,printCopies,body.pedeai_enabled == null ? current.pedeai_enabled : (bool(body.pedeai_enabled)?1:0),["sandbox","production"].includes(body.pedeai_environment)?body.pedeai_environment:(current.pedeai_environment||"sandbox"),clean(body.pedeai_store_id == null ? current.pedeai_store_id : body.pedeai_store_id,160),clean(body.pedeai_client_id == null ? current.pedeai_client_id : body.pedeai_client_id,160),clean(body.pedeai_api_base_url == null ? current.pedeai_api_base_url : body.pedeai_api_base_url,300),pedeaiToken,pedeaiWebhookSecret
      ),
      auditStatement(env.DB,"settings_updated","settings","1","Configurações do sistema atualizadas",{ table_count:Math.max(0,Math.min(200,int(body.table_count,current.table_count))),featured_product_limit:featuredProductLimit,print_copies:printCopies,delivery_fee_rules:neighborhoodFees.length })
    ]);
    await clearCatalogCache();
    return json({ ok:true });
  }
  return json({ error: "Rota não encontrada." }, 404);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    try {
      if (url.pathname.startsWith("/api/")) return await api(request, env, url);
      if (url.pathname === "/app.css") return text(APP_CSS, "text/css", "no-cache");
      if (url.pathname === "/app.js") return text(APP_JS, "text/javascript", "no-cache");
      if (url.pathname === "/image") return await proxyImage(url);
      if (url.pathname === "/brand-placeholder.svg") return brandPlaceholder();
      if (url.pathname.startsWith("/media/")) return media(url.pathname.slice(7));
      if (url.pathname.startsWith("/uploads/") && env.MEDIA) {
        const object = await env.MEDIA.get(decodeURIComponent(url.pathname.slice(9)));
        if (!object) return new Response("Imagem não encontrada",{status:404});
        const headers = new Headers(); object.writeHttpMetadata(headers); headers.set("etag",object.httpEtag); headers.set("cache-control","public, max-age=31536000, immutable");
        return new Response(object.body,{headers});
      }
      if (["/","/painel","/pedido","/mesas","/caixa","/caixa/sao-goncalo"].includes(url.pathname)) return text(APP_HTML, "text/html", "no-cache");
      return new Response("Não encontrado", { status:404 });
    } catch (error) {
      console.error(error);
      return url.pathname.startsWith("/api/") ? json({ error:"O serviço está temporariamente indisponível." },500) : new Response("Serviço indisponível",{status:500});
    }
  }
};







