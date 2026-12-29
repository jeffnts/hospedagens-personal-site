# JEFFNTS.CODES · Hospedagem gerenciada

Hospedagem para sites, sistemas, APIs, automações e aplicações de IA, **a partir de R$ 99,90 por mês por projeto**. A JEFFNTS.CODES cuida da infraestrutura e oferece horas de desenvolvimento para você melhorar o que já está em produção.

[Conversar pelo WhatsApp](https://wa.me/5579998474175?text=Ol%C3%A1!%20Gostaria%20de%20ajuda%20para%20escolher%20um%20plano%20de%20hospedagem%20para%20meu%20projeto.) · [Área do cliente](https://projetos.jeffdoscodigos.com.br/) · [Site institucional](https://www.jeffdoscodigos.com.br/br)

[Planos](#planos-de-hospedagem) · [Como contratar](#como-contratar) · [Execução local](#execução-local) · [Arquitetura](#arquitetura) · [Manutenção](#manutenção)

## Planos de hospedagem

Imagine que seu site recebe pedidos de orçamento, mas alguém da equipe ainda precisa copiar cada contato para outra ferramenta. Com as horas de desenvolvimento, você pode solicitar ajustes no formulário, integrar os contatos ao seu sistema e automatizar o aviso para a equipe comercial. O tempo necessário depende do escopo de cada solicitação.

Todos os planos incluem recursos dimensionados para o projeto, certificados SSL, backups automáticos conforme a política do serviço, monitoramento da infraestrutura e suporte técnico especializado em horário comercial. As aplicações continuam em operação fora do horário de atendimento. A equipe gerencia a infraestrutura e o serviço não inclui acesso administrativo direto aos servidores.

| Plano | Desenvolvimento por mês | Mensal | Semestral · 10% de desconto | Anual · 15% de desconto |
| --- | --- | ---: | ---: | ---: |
| **Essencial** | Sem horas mensais incluídas | R$ 99,90 | R$ 539,46 | R$ 1.018,98 |
| **Starter** | 1 h | R$ 199,90 | R$ 1.079,46 | R$ 2.038,98 |
| **Professional** | 2 h | R$ 299,90 | R$ 1.619,46 | R$ 3.058,98 |
| **Business** | 4 h | R$ 499,90 | R$ 2.699,46 | R$ 5.098,98 |

Os preços são **por projeto**. As colunas semestral e anual mostram o total já com desconto, pago antecipadamente em uma única vez via Pix. Em qualquer ciclo, as horas se renovam a cada mês e não se acumulam.

### Qual plano escolher?

- **Essencial** atende quem precisa manter o projeto online e prefere contratar melhorias pontuais.
- **Starter** reserva uma hora por mês para pequenos ajustes recorrentes.
- **Professional** oferece duas horas mensais para quem mantém uma rotina de melhorias e integrações.
- **Business** oferece quatro horas mensais para equipes que precisam de mais tempo de desenvolvimento.

Se a demanda aumentar em um mês, você pode [comprar horas avulsas no painel](https://projetos.jeffdoscodigos.com.br/hospedagens) por **R$ 120,00 por hora**, sem mudar de plano. Por exemplo, 3 horas custam R$ 360,00. Cada compra vale por 30 dias corridos a partir da confirmação do pagamento. Os descontos da hospedagem não se aplicam às horas avulsas.

Qualquer trabalho acima do saldo exige aprovação prévia. Licenças, consumo de APIs e outros serviços de terceiros são cobrados separadamente. O desenvolvimento inicial de um novo projeto pode ser orçado à parte.

## Como contratar

1. [Conte o que deseja hospedar pelo WhatsApp](https://wa.me/5579998474175). Se o projeto já existe, informe quais tecnologias utiliza e o que gostaria de melhorar. A equipe avalia a compatibilidade.
2. Escolha o plano e o ciclo de pagamento. Com o projeto cadastrado, conclua a contratação via Pix no [painel de hospedagens](https://projetos.jeffdoscodigos.com.br/hospedagens).
3. Na [área do cliente](https://projetos.jeffdoscodigos.com.br/), acompanhe vencimentos, renovações, pagamentos, uso e validade das horas.

## Execução local

Este repositório contém a página pública da campanha, servida na rota `/`. O painel do cliente é uma aplicação separada. Para executar a página, use Node.js 22.12 ou superior e npm.

Execute os comandos abaixo na raiz do projeto.

```sh
npm ci
npm run dev
```

Abra o endereço indicado pelo Vite no terminal. A página funciona localmente sem credenciais, banco de dados ou servidor de API.

| Comando | Função |
| --- | --- |
| `npm ci` | Instala as versões registradas em `package-lock.json`. |
| `npm run dev` | Inicia o servidor de desenvolvimento com atualização automática. |
| `npm run lint` | Verifica o código com ESLint. |
| `npm run build` | Executa `tsc -b` e gera os arquivos de produção em `dist/` com o Vite. |
| `npm run preview` | Serve localmente o último build para conferência. |

## Arquitetura

O [index.html](index.html) define os metadados, recupera o tema salvo antes da primeira renderização e carrega [main.tsx](src/main.tsx). O React monta a aplicação em `#root` com `StrictMode`. O [App.tsx](src/App.tsx) organiza as seções na ordem em que aparecem na página.

| Tecnologia | Uso no projeto |
| --- | --- |
| React 19 e TypeScript 6 | Componentes, propriedades tipadas e estado local com hooks. |
| Vite 8 | Servidor de desenvolvimento, resolução de imports e build de produção. |
| Tailwind CSS 4 | Layout responsivo, temas, estilos compartilhados e animações em [src/index.css](src/index.css). |
| Lucide React | Ícones de serviços, navegação e controles. |
| Canvas, SVG e `simplex-noise` | Ondas da abertura, partículas de “Como contratar” e ilustrações. |
| Aceternity UI e Kokonut UI | Componentes adaptados e mantidos no próprio [diretório de interface](src/components/ui/), incluindo a barra de navegação, grades e cartões de planos. |

### Organização dos componentes

```text
src/
├── main.tsx
├── App.tsx
├── index.css
├── config/
│   ├── config.ts
│   └── index.ts
└── components/
    ├── Hero/
    │   ├── Hero.tsx
    │   └── index.ts
    ├── Pricing/
    ├── Hours/
    ├── Faq/
    └── ui/
```

A árvore mostra parte da estrutura. Cada componente de página tem uma pasta com o arquivo de implementação e um `index.ts` que o exporta como padrão. Os componentes reutilizáveis de `ui/` ficam diretamente nessa pasta. O alias `@/` aponta para `src/` no [Vite](vite.config.ts) e no [TypeScript](tsconfig.app.json).

```tsx
import Hero from '@/components/Hero'
import { PlanCard } from '@/components/ui/plan-card'
import { money, plans } from '@/config'
```

### Fluxo de dados e interações

- [Hero](src/components/Hero/Hero.tsx) compartilha o estado de pausa entre a frase rotativa, as ondas e a órbita de serviços. A prévia de projeto é ilustrativa.
- [Pricing](src/components/Pricing/Pricing.tsx) mantém o ciclo selecionado e o envia a cada [PlanCard](src/components/ui/plan-card.tsx). O cartão usa o mesmo índice para exibir o total e montar a mensagem do WhatsApp. O visitante decide se quer enviá-la.
- [Hours](src/components/Hours/Hours.tsx) calcula a estimativa no navegador. O cliente informa a quantidade novamente, seleciona o projeto e paga no painel.
- [ThemeToggle](src/components/ThemeToggle/ThemeToggle.tsx) e [CookiePreferences](src/components/CookiePreferences/CookiePreferences.tsx) usam `localStorage` para lembrar preferências. Sem escolha de tema salva, a página acompanha o sistema. As animações respeitam `prefers-reduced-motion`.

## Manutenção

Edite [src/config/config.ts](src/config/config.ts) para atualizar os dados comerciais. O [index.ts](src/config/index.ts) disponibiliza as exportações por `@/config`.

| O que alterar | Onde alterar |
| --- | --- |
| Nomes, horas mensais, cores, descrições e totais dos planos | `plans` |
| Ciclos e percentuais exibidos | `cycles` e `discounts` |
| Preço e validade das horas avulsas | `hourly` e `validity` |
| Links do painel e site institucional | `client`, `hosting` e `website` |
| Número comercial e textos de contato | `whatsapp()` |
| Perguntas frequentes e frases da abertura | `faq`, `headlines` e `headlineInterval` |

**Preços são inteiros em centavos.** O valor `9990` representa R$ 99,90. A função `money()` formata os valores em reais. Cada lista `prices` segue a ordem mensal, semestral e anual. Alterar apenas `discounts` não recalcula os totais. Ao mudar a oferta, revise também a tabela deste README e o preço inicial nos metadados de [index.html](index.html).

### SEO e publicação

O comando `npm run build` gera os arquivos locais para [hospedagens.jeffdoscodigos.com.br](https://hospedagens.jeffdoscodigos.com.br/). A publicação é uma etapa separada.

[src/prerender.tsx](src/prerender.tsx) renderiza a aplicação em HTML e cria os dados estruturados de site e serviço a partir dos planos. [scripts/prerender.mjs](scripts/prerender.mjs) insere o conteúdo e o JSON-LD no HTML final, gera o sitemap e escreve as diretivas de rastreamento. O navegador usa `hydrateRoot` para ativar as interações. Em desenvolvimento, `npm run dev` usa a renderização do cliente.

Publique somente `dist/`. A pasta `dist-ssr/` é intermediária. Se o domínio mudar, atualize `campaign` em [src/config/config.ts](src/config/config.ts), a URL canônica e `og:url` em [index.html](index.html). O sitemap lista apenas a raiz porque as seções da página usam âncoras.

### Antes de publicar

1. Execute `npm run lint`, `npm run build` e `npm run preview`.
2. Confira os temas claro e escuro em 360, 768 e 1440 px. Teste o menu móvel, as âncoras, o FAQ pelo teclado e os controles de pausa.
3. Alterne os três ciclos e compare os quatro planos com a tabela. Confira o destino e o texto dos links de WhatsApp sem enviar mensagens.
4. Simule 3 horas e confira o total de R$ 360,00. Verifique se o link de compra abre o painel de hospedagens.
5. Publique o conteúdo de `dist/` na raiz do domínio da campanha e confira a URL canônica e os metadados sociais.
6. Confira [robots.txt](https://hospedagens.jeffdoscodigos.com.br/robots.txt) e [sitemap.xml](https://hospedagens.jeffdoscodigos.com.br/sitemap.xml). Na propriedade verificada do [Google Search Console](https://search.google.com/search-console/), envie o sitemap e use a inspeção de URL para verificar a página inicial e solicitar a indexação.

