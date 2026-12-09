import type { Negocio } from "./tipos";

/**
 * DADOS DO CLIENTE
 * Para um novo restaurante, troque os valores abaixo e o arquivo cardapio.ts.
 * Não é preciso mexer em nenhum componente.
 * Os dados atuais são de uma hamburgueria fictícia, usada como demonstração.
 */
export const negocio: Negocio = {
  nome: "Brasa Burger",
  slogan: "Hambúrguer artesanal na brasa",
  chamada: "Burger na brasa, do jeito que tem que ser.",
  descricao:
    "Blend da casa grelhado no carvão, pão brioche assado todo dia e batata cortada na hora. Escolha aqui e o pedido chega pronto no nosso WhatsApp, sem taxa de aplicativo.",
  fotoCapa: "https://images.unsplash.com/photo-1571091718767-18b5b1457add",
  destaques: ["cheddar-bacon", "duplo", "combo-casal"],
  diferenciais: [
    "Blend 150g moído na casa",
    "Grelhado no carvão",
    "Pão brioche assado todo dia",
    "Batata cortada na hora",
    "Molhos da casa",
  ],
  promocoes: [
    {
      titulo: "Quarta em dobro",
      quando: "Toda quarta",
      texto: "Pediu um Cheddar Bacon, o segundo sai pela metade do preço.",
    },
    {
      titulo: "Combo Casal",
      quando: "Sexta e sábado",
      texto: "Dois Cheddar Bacon, batata grande e dois refrigerantes.",
      preco: 89,
    },
    {
      titulo: "Retire no balcão",
      quando: "Todos os dias",
      texto: "Pedido para retirada não paga taxa de entrega.",
    },
  ],
  faq: [
    {
      pergunta: "Até onde vocês entregam?",
      resposta:
        "Entregamos no Centro e bairros vizinhos, de 30 a 50 minutos. A taxa é de R$ 6,00.",
    },
    {
      pergunta: "Quais formas de pagamento vocês aceitam?",
      resposta:
        "Pix, cartão de crédito e débito, ou dinheiro. Se for dinheiro, avise o troco no pedido.",
    },
    {
      pergunta: "Tem opção vegetariana?",
      resposta:
        "Tem. O Veggie da Horta é feito com grão-de-bico, e as porções de batata e onion rings são vegetarianas.",
    },
    {
      pergunta: "Posso retirar no balcão?",
      resposta: 'Pode. Escolha "Retirar" no pedido e não paga taxa de entrega.',
    },
  ],
  historia: {
    titulo: "Fogo, carne boa e paciência",
    paragrafos: [
      "A Brasa nasceu de uma churrasqueira no quintal e da vontade de fazer o hambúrguer que a gente queria comer no bairro.",
      "Até hoje o blend é moído aqui, a carne vai para o carvão e o pão sai do forno no mesmo dia. Sem atalho.",
    ],
    foto: "https://images.unsplash.com/photo-1554306297-0c86e837d24b",
  },
  whatsapp: "5511999999999",
  telefoneExibicao: "(11) 99999-9999",
  instagram: "brasaburger",
  endereco: {
    rua: "Rua das Brasas, 120",
    bairro: "Centro",
    cidade: "São Paulo",
    uf: "SP",
  },
  siteUrl: "https://restaurante-demo-puce.vercel.app",
  taxaEntrega: 6,
  tempoEntrega: "30 a 50 min",
  pagamentos: ["Pix", "Cartão", "Dinheiro"],
  horarios: [
    { dia: 1, rotulo: "Segunda", abre: null, fecha: null },
    { dia: 2, rotulo: "Terça", abre: "18:00", fecha: "23:00" },
    { dia: 3, rotulo: "Quarta", abre: "18:00", fecha: "23:00" },
    { dia: 4, rotulo: "Quinta", abre: "18:00", fecha: "23:00" },
    { dia: 5, rotulo: "Sexta", abre: "18:00", fecha: "00:00" },
    { dia: 6, rotulo: "Sábado", abre: "18:00", fecha: "00:00" },
    { dia: 0, rotulo: "Domingo", abre: "18:00", fecha: "22:30" },
  ],
  cores: {
    principal: "#e8541c",
    destaque: "#f2b630",
    escuro: "#1b1511",
  },
  demonstracao: true,
};
