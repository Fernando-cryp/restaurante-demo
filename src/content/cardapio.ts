import type { Adicional, Categoria } from "./tipos";

export const adicionais: Adicional[] = [
  { id: "bacon", nome: "Bacon extra", preco: 5 },
  { id: "cheddar", nome: "Cheddar extra", preco: 4 },
  { id: "ovo", nome: "Ovo", preco: 3 },
  { id: "cebola", nome: "Cebola caramelizada", preco: 3 },
  { id: "carne", nome: "Carne extra 150g", preco: 9 },
];

export const cardapio: Categoria[] = [
  {
    id: "burgers",
    nome: "Burgers",
    observacao:
      "Todos no pão brioche da casa. Troque a carne por frango ou veggie sem custo.",
    itens: [
      {
        id: "classico",
        peso: "150 g",
        nome: "Brasa Clássico",
        descricao:
          "Blend 150g, queijo prato, alface, tomate e maionese da casa.",
        preco: 28,
        foto: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd",
        aceitaAdicionais: true,
      },
      {
        id: "cheddar-bacon",
        peso: "150 g",
        nome: "Cheddar Bacon",
        descricao: "Blend 150g, cheddar cremoso, bacon crocante e cebola roxa.",
        preco: 34,
        foto: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90",
        destaque: "Mais pedido",
        aceitaAdicionais: true,
      },
      {
        id: "duplo",
        peso: "240 g",
        nome: "Duplo Brasa",
        descricao:
          "Dois blends de 120g, queijo duplo, picles e molho especial.",
        preco: 39,
        foto: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9",
        aceitaAdicionais: true,
      },
      {
        id: "frango",
        peso: "160 g",
        novidade: true,
        selos: ["picante"],
        nome: "Frango Crocante",
        descricao: "Sobrecoxa empanada, salada de repolho e maionese de alho.",
        preco: 29,
        foto: "https://images.unsplash.com/photo-1637710847214-f91d99669e18",
        aceitaAdicionais: true,
      },
      {
        id: "veggie",
        peso: "140 g",
        selos: ["vegetariano"],
        nome: "Veggie da Horta",
        descricao:
          "Burger de grão-de-bico, queijo coalho, rúcula e tomate seco.",
        preco: 30,
        foto: "https://images.unsplash.com/photo-1550547660-d9450f859349",
        aceitaAdicionais: true,
        indisponivel: true,
      },
    ],
  },
  {
    id: "combos",
    nome: "Combos",
    observacao: "Escolha o refrigerante na observação do pedido.",
    itens: [
      {
        id: "combo-classico",
        nome: "Combo Clássico",
        descricao: "Brasa Clássico, batata média e refrigerante lata.",
        preco: 42,
        foto: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d",
        aceitaAdicionais: true,
      },
      {
        id: "combo-casal",
        precoAntigo: 101,
        nome: "Combo Casal",
        descricao: "Dois Cheddar Bacon, batata grande e dois refrigerantes.",
        preco: 89,
        foto: "https://images.unsplash.com/photo-1551782450-17144efb9c50",
        destaque: "Para dois",
        aceitaAdicionais: true,
      },
    ],
  },
  {
    id: "porcoes",
    nome: "Porções",
    itens: [
      {
        id: "batata",
        peso: "400 g",
        selos: ["vegetariano", "sem-gluten"],
        nome: "Batata Rústica",
        descricao: "Cortada na hora, com alecrim e sal grosso. Serve 2.",
        preco: 22,
        foto: "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5",
      },
      {
        id: "batata-cheddar",
        peso: "450 g",
        nome: "Batata Cheddar e Bacon",
        descricao: "Batata coberta com cheddar cremoso e bacon.",
        preco: 29,
        foto: "https://images.unsplash.com/photo-1647705195905-671a25be159d",
      },
      {
        id: "onion",
        peso: "300 g",
        selos: ["vegetariano"],
        nome: "Onion Rings",
        descricao: "Anéis de cebola empanados, com molho barbecue.",
        preco: 24,
        foto: "https://images.unsplash.com/photo-1766735126781-1b2527043bf0",
      },
    ],
  },
  {
    id: "bebidas",
    nome: "Bebidas",
    itens: [
      {
        id: "refri",
        peso: "350 ml",
        selos: ["vegetariano", "sem-gluten", "sem-lactose"],
        nome: "Refrigerante lata",
        descricao: "Coca-Cola, Guaraná ou Sprite, 350 ml.",
        preco: 7,
        foto: "https://images.unsplash.com/photo-1629186235045-80d4147d90dc",
      },
      {
        id: "suco",
        peso: "400 ml",
        selos: ["vegetariano", "sem-gluten", "sem-lactose"],
        nome: "Suco natural",
        descricao: "Laranja, limão ou maracujá, 400 ml.",
        preco: 10,
        foto: "https://images.unsplash.com/photo-1600271886742-f049cd451bba",
      },
      {
        id: "shake",
        peso: "400 ml",
        selos: ["vegetariano"],
        nome: "Milkshake",
        descricao: "Chocolate, morango ou ovomaltine, 400 ml.",
        preco: 18,
        foto: "https://images.unsplash.com/photo-1572490122747-3968b75cc699",
      },
    ],
  },
];
