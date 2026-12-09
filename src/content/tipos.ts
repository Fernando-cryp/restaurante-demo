export type Ilustracao = "burger" | "combo" | "porcao" | "bebida";

export type Selo = "vegetariano" | "sem-gluten" | "sem-lactose" | "picante";

export const SELOS: Record<Selo, { curto: string; nome: string }> = {
  vegetariano: { curto: "V", nome: "Vegetariano" },
  "sem-gluten": { curto: "SG", nome: "Sem glúten" },
  "sem-lactose": { curto: "SL", nome: "Sem lactose" },
  picante: { curto: "P", nome: "Picante" },
};

export type ItemCardapio = {
  id: string;
  nome: string;
  descricao: string;
  preco: number;
  /** Preço anterior, mostrado riscado quando há promoção. */
  precoAntigo?: number;
  /** Ex.: "150 g", "350 ml". */
  peso?: string;
  selos?: Selo[];
  novidade?: boolean;
  /** Caminho em /public (ex.: "/fotos/classico.jpg") ou URL de imagem liberada. */
  foto?: string;
  /** Usada só quando não há foto. */
  ilustracao?: Ilustracao;
  destaque?: string;
  indisponivel?: boolean;
  /** Mostra a lista de adicionais ao escolher o item. */
  aceitaAdicionais?: boolean;
};

export type Categoria = {
  id: string;
  nome: string;
  /** Aviso curto que vale para a categoria inteira. */
  observacao?: string;
  itens: ItemCardapio[];
};

export type Adicional = {
  id: string;
  nome: string;
  preco: number;
};

/** dia: 0 = domingo ... 6 = sábado. Horas no formato "HH:MM". Fechado = null. */
export type Horario = {
  dia: number;
  rotulo: string;
  abre: string | null;
  fecha: string | null;
};

export type Promocao = {
  titulo: string;
  quando: string;
  texto: string;
  preco?: number;
};

export type Negocio = {
  nome: string;
  slogan: string;
  /** Título grande da capa. */
  chamada: string;
  fotoCapa: string;
  /** Ids dos itens mostrados em "Mais pedidos". */
  destaques: string[];
  /** Frases curtas que passam na faixa abaixo da capa. Deixe [] para esconder. */
  diferenciais: string[];
  /** Deixe [] para esconder a seção. */
  promocoes: Promocao[];
  /** Perguntas frequentes. Deixe [] para esconder. */
  faq: { pergunta: string; resposta: string }[];
  /** Omitir para esconder a seção "Nossa história". */
  historia?: { titulo: string; paragrafos: string[]; foto: string };
  descricao: string;
  /** Somente dígitos, com 55 + DDD. Ex.: "5511999999999" */
  whatsapp: string;
  telefoneExibicao: string;
  instagram?: string;
  endereco: {
    rua: string;
    bairro: string;
    cidade: string;
    uf: string;
    cep?: string;
  };
  siteUrl: string;
  taxaEntrega: number;
  tempoEntrega: string;
  pagamentos: string[];
  horarios: Horario[];
  cores: {
    principal: string;
    destaque: string;
    escuro: string;
  };
  /** true exibe o aviso de "modelo de demonstração" no rodapé. */
  demonstracao: boolean;
};
