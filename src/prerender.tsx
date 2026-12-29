import { renderToString } from 'react-dom/server'
import App from '@/App'
import { campaign, cycles, plans, website } from '@/config'

export { campaign }
export const html = renderToString(<App />)

const organization = {
  '@type': 'Organization',
  name: 'JEFFNTS.CODES',
  url: website,
}

export const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'JEFFNTS.CODES',
      url: campaign,
      inLanguage: 'pt-BR',
      publisher: organization,
    },
    {
      '@type': 'Service',
      name: 'Hospedagem gerenciada para sites, sistemas e IA',
      serviceType: 'Hospedagem gerenciada com opção de horas de desenvolvimento',
      url: campaign,
      provider: organization,
      offers: plans.flatMap((plan) =>
        plan.prices.map((price, index) => ({
          '@type': 'Offer',
          name: `${plan.name} · ${cycles[index]} por projeto`,
          url: campaign + '#planos',
          description: plan.text,
          price: (price / 100).toFixed(2),
          priceCurrency: 'BRL',
        })),
      ),
    },
  ],
}
