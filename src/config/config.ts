export const client = 'https://projetos.jeffdoscodigos.com.br/'
export const hosting = client + 'hospedagens'
export const campaign = 'https://hospedagens.jeffdoscodigos.com.br/'
export const website = 'https://www.jeffdoscodigos.com.br/br'
export const hourly = 12000
export const validity = 30
export const headlineInterval = 5000
export const headlines = [
  ['Tecnologia que ', 'evolui', ' com seu negócio.'],
  ['Horas para ', 'melhorar', ' seu site.'],
  ['', 'Automações', ' para sua rotina.'],
  ['', 'Suporte', ' para o seu sistema.'],
] as const
export const cycles = ['Mensal', 'Semestral', 'Anual']
export const discounts = [0, 10, 15]
export const plans = [
  {
    name: 'Essencial',
    hours: 0,
    color: 'teal',
    prices: [9990, 53946, 101898],
    text: 'Para manter o projeto online e contratar melhorias quando precisar.',
  },
  {
    name: 'Starter',
    hours: 1,
    color: 'blue',
    prices: [19990, 107946, 203898],
    text: 'Para pequenos ajustes mensais.',
  },
  {
    name: 'Professional',
    hours: 2,
    color: 'purple',
    prices: [29990, 161946, 305898],
    text: 'Para quem mantém uma rotina de melhorias e integrações.',
  },
  {
    name: 'Business',
    hours: 4,
    color: 'amber',
    prices: [49990, 269946, 509898],
    text: 'Para quem precisa de mais tempo mensal para desenvolvimento.',
  },
]
const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
export const money = (cents: number) => currency.format(cents / 100).replace(/\s/g, ' ')
export function whatsapp(plan?: (typeof plans)[number], cycle = 0) {
  const message = plan
    ? `Olá! Tenho interesse no plano ${plan.name} de hospedagem gerenciada, com pagamento ${cycles[cycle].toLowerCase()} de ${money(plan.prices[cycle])} por projeto. Podemos conversar sobre o que preciso hospedar?`
    : 'Olá! Gostaria de ajuda para escolher um plano de hospedagem para meu projeto.'
  return 'https://wa.me/5579998474175?text=' + encodeURIComponent(message)
}
export const faq = [
  [
    'Posso hospedar um site ou sistema que já existe?',
    'Sim. Conte pelo WhatsApp como ele funciona e quais tecnologias utiliza para avaliarmos a compatibilidade.',
  ],
  [
    'Qual plano escolher se eu só precisar de manutenção ocasional?',
    'Escolha o Essencial e compre horas avulsas quando precisar de ajustes.',
  ],
  [
    'O que posso solicitar com as horas de desenvolvimento?',
    'Você pode pedir ajustes em um formulário, integrar uma ferramenta ou melhorar um fluxo de atendimento. O tempo depende do escopo de cada solicitação.',
  ],
  [
    'As horas mensais acumulam no semestre ou no ano?',
    'Não. A quantidade de horas se renova a cada mês e o saldo mensal não utilizado expira, independentemente do ciclo de pagamento.',
  ],
  [
    'Quando as horas avulsas começam a valer e quando expiram?',
    `Ficam disponíveis após a confirmação do pagamento. Cada compra vence de forma independente após ${validity} dias corridos.`,
  ],
  [
    'Como funciona o pagamento semestral ou anual?',
    `Você paga o total antecipado via Pix, em uma única vez, com desconto de ${discounts[1]}% no semestre ou ${discounts[2]}% no ano.`,
  ],
  [
    'O que acontece se uma demanda ultrapassar meu saldo?',
    'Avaliamos o tempo adicional com você. Qualquer trabalho acima do saldo exige sua aprovação prévia.',
  ],
  [
    'APIs, licenças e outros serviços estão incluídos?',
    'O consumo de APIs, as licenças e os serviços de terceiros são cobrados separadamente.',
  ],
  [
    'Qual é o horário do suporte?',
    'O atendimento técnico acontece em horário comercial. As aplicações continuam em operação fora desse horário.',
  ],
  [
    'Posso contratar o desenvolvimento de um novo projeto?',
    'Sim. Conte sua ideia pelo WhatsApp. O desenvolvimento inicial poderá ser orçado à parte.',
  ],
]
