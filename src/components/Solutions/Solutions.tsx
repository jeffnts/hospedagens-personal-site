import { Database, Globe, Workflow, Bot, BrainCircuit, Blocks, Terminal } from 'lucide-react'
import { BentoGrid, BentoGridItem } from '@/components/ui/bento-grid'
import SolutionArt from '@/components/SolutionArt'
import { SectionBackground } from '@/components/ui/section-background'

const solutions = [
  [
    Globe,
    'Sites e aplicações web',
    'Sites institucionais, landing pages, sistemas administrativos, plataformas SaaS e aplicações sob medida.',
  ],
  [Terminal, 'Sistemas e APIs', 'Serviços de backend, APIs e integrações entre plataformas.'],
  [
    Workflow,
    'Automações',
    'Fluxos de trabalho, integrações comerciais e tarefas repetitivas automatizadas.',
  ],
  [
    Bot,
    'Chatbots e atendimento',
    'Atendimento automatizado, integrações com WhatsApp e relacionamento com clientes.',
  ],
  [
    BrainCircuit,
    'Inteligência artificial',
    'Agentes de IA, assistentes virtuais e processamento inteligente de informações.',
  ],
  [Database, 'Bancos de dados', 'Bancos gerenciados para aplicações, sistemas e automações.'],
  [
    Blocks,
    'Aplicações personalizadas',
    'Projetos com requisitos específicos, sujeitos à análise de compatibilidade e viabilidade técnica.',
  ],
] as const

export function Solutions() {
  return (
    <section className="wrap relative isolate" id="solucoes">
      <SectionBackground pattern="lines" />
      <h2>O que você pode hospedar</h2>
      <p>
        Mantenha suas soluções online enquanto cuidamos da infraestrutura. Escolha um plano de
        hospedagem que acompanhe as necessidades do seu negócio e conte com horas de
        desenvolvimento para manter, melhorar e evoluir seus projetos.
      </p>
      <BentoGrid>
        {solutions.map(([Icon, title, text], index) => (
          <BentoGridItem
            key={title}
            title={title}
            description={text}
            className="sm:first:col-span-2 md:last:col-span-2"
            icon={<Icon className={index % 2 ? 'shrink-0 text-action' : 'shrink-0 text-accent'} />}
            header={<SolutionArt index={index} />}
          />
        ))}
      </BentoGrid>
      <p>
        Podemos hospedar projetos com Next.js, Node.js, n8n, Chatwoot, Evolution API, PostgreSQL
        e Redis. Licenças e consumo de serviços externos são cobrados à parte.
      </p>
    </section>
  )
}
