import { useState } from 'react'
import { Footer } from '../components/Footer'
import { TopNavBar } from '../components/TopNavBar'
import { ErrorState, LoadingState, PageMain } from '../components/UiStates'
import { useFadeRiseStagger } from '../hooks/useFadeRiseStagger'
import { useOpportunities } from '../hooks/useOpportunities'
import { formatOpportunityPrice, getOpportunityImage } from '../utils/opportunityView'

const FALLBACK_IMAGES = {
  card1:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDwfUCokIHmHlMV4uq1Yk1S-biq9cZ25N_GcvpD5IR7l0cvArNHcy-PsgoIQq_7GXVKkuAr9RqvI9SLDrGDdGF3aRp6grivKsoFp6wUMmsWMy5gM5LL5ftQscQ1zBPXfOciRHx6jBJ4m2c3L3-Dxlz9TSL6xv6aINp-uIUQsGFPJymZn7_ESGTyi6ykc3yE6Ckg16QyPlhBS6On_opXaQ3Nwp58X2JdI8uoAKLb5r1J8GAYRVgAEEVL_HZ62_UcOpUUp48TTImyc3U',
  card2:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDOilJlq1_agvERiI9CT5nIrzV3CqHAMGa52horQxxGV16951K_Wph9ArAHlk9cSLVB0Bl49etJfpkk6xpqrLg4QWDLrKcI7mREItnKdQBgla_3kEqDQQCOaDvwXnq7s1V-pA5_Qn9d1GJjU4FKiU53aRjWkmVf8vOjgYWAZe34oviz61PwPefLf99v1WIQUbpOSSLH0yy1fdnqDmb0FakHo_HmQq37LiSxCTkN4DD-cHsjuJA8amzZnEWPda0mrhMv9grsXfmj3A8',
  card3:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCq8CfaI9PyQS1PJaWJJv4fHbWrf8zv6xhGWSYRQN5IgWKkr-PbtyUQIdIajNPWiKlyV-pNwh4B9ot9tjeodyV6UcHY4HOdaZjivlQwrCdoZ5pbPlA2M7aj2RlvGGtKTA4N9D6TEQmkUQYV6gQGl2qd20zgedODHGyr5BwPVTovJMAGE7A52ocXK8LzQZkuq01iWvW1QWe32e3SyteZRHw8AN5UD6Z2pDQDsJiz7Rn6eefoL2YohOn54gDn3OKnrb0rDbyPS9mLxEE',
}

export function ExplorePage() {
  const { data, isLoading, isError, refetch } = useOpportunities()
  const [container, setContainer] = useState<HTMLElement | null>(null)
  useFadeRiseStagger(container)

  const card1 = data?.[0]
  const card2 = data?.[1]
  const card3 = data?.[2]

  return (
    <div className="bg-background text-on-background font-body-md antialiased selection:bg-tertiary-fixed selection:text-tertiary min-h-screen flex flex-col">
      <TopNavBar />

      <div ref={setContainer} className="flex-grow">
        {isLoading ? (
          <PageMain>
            <LoadingState />
          </PageMain>
        ) : isError ? (
          <PageMain>
            <ErrorState onRetry={() => refetch()} />
          </PageMain>
        ) : (
          <main className="max-w-screen-2xl mx-auto px-margin-mobile md:px-margin-desktop w-full overflow-hidden">
            <section className="py-section-gap flex flex-col items-start w-full max-w-4xl fade-rise">
              <h1 className="font-display-lg text-display-lg md:font-display-xl md:text-display-xl text-primary mb-8 leading-tight">
                Encuentra gangas reales en apartamentos
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                Descubre espacios curados con una estética editorial moderna. Sin ruido, solo los mejores hogares que encajan con tu
                estilo de vida.
              </p>
            </section>

            <section className="grid grid-cols-4 md:grid-cols-12 gap-gutter pb-section-gap">
              <article className="col-span-4 md:col-span-7 flex flex-col gap-6 fade-rise relative mb-12 md:mb-0 group">
                <div className="relative w-full aspect-[4/5] bg-surface-container-high rounded-lg overflow-hidden shimmer-bg ambient-shadow">
                  <img
                    alt={card1?.title ?? 'Interior de apartamento'}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={getOpportunityImage(card1, FALLBACK_IMAGES.card1)}
                  />
                  <div className="absolute top-6 left-6 bg-secondary text-on-secondary font-sticker-badge text-sticker-badge py-2 px-4 rounded-full italic transform -rotate-3 shadow-lg z-10 border border-white/20 backdrop-blur-sm">
                    GANGA
                  </div>
                </div>

                <div className="flex flex-col gap-2 z-10 bg-surface -mt-16 md:-mt-0 md:pl-0 pl-6 w-11/12 md:w-full relative">
                  <h2 className="font-headline-md text-headline-md text-primary mt-4">{card1?.title ?? 'Ático Minimalista en Malasaña'}</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-2">
                    85m2 <span className="text-outline-variant">•</span> 2 Hab <span className="text-outline-variant">•</span> 1 Baño
                  </p>
                  <div className="flex flex-col sm:flex-row justify-between sm:items-end mt-4 gap-4">
                    <div className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary tracking-tight">
                      {formatOpportunityPrice(card1)} <span className="font-body-md text-body-md text-on-surface-variant font-normal">/ mes</span>
                    </div>
                    <a
                      className="btn-shine bg-primary text-on-primary font-label-md text-label-md px-8 py-4 rounded uppercase tracking-widest hover:bg-primary-container transition-colors duration-300 w-full sm:w-auto text-center"
                      href={card1?.originalUrl ?? '#'}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Ver en la web
                    </a>
                  </div>
                </div>
              </article>

              <article className="col-span-4 md:col-span-5 flex flex-col gap-6 fade-rise md:mt-asymmetric-offset group relative">
                <div className="relative w-full aspect-[3/4] bg-surface-container-high rounded-lg overflow-hidden shimmer-bg ambient-shadow">
                  <img
                    alt={card2?.title ?? 'Cocina moderna'}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={getOpportunityImage(card2, FALLBACK_IMAGES.card2)}
                  />
                  <div className="absolute top-6 right-6 bg-tertiary-fixed text-on-tertiary-fixed font-sticker-badge text-sticker-badge py-2 px-4 rounded-full italic transform rotate-2 shadow-md z-10">
                    NUEVO
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <h2 className="font-headline-md text-headline-md text-primary mt-2">{card2?.title ?? 'Loft Industrial Reformado'}</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant flex items-center gap-2">
                    110m2 <span className="text-outline-variant">•</span> 1 Hab <span className="text-outline-variant">•</span> 2 Baños
                  </p>
                  <div className="flex flex-col xl:flex-row justify-between xl:items-end mt-4 gap-4">
                    <div className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary tracking-tight">
                      {formatOpportunityPrice(card2)} <span className="font-body-md text-body-md text-on-surface-variant font-normal">/ mes</span>
                    </div>
                    <a
                      className="btn-shine bg-surface-container text-primary font-label-md text-label-md px-6 py-3 rounded uppercase tracking-widest hover:bg-surface-container-high transition-colors duration-300 w-full xl:w-auto text-center border border-surface-dim"
                      href={card2?.originalUrl ?? '#'}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Ver detalles
                    </a>
                  </div>
                </div>
              </article>

              <article className="col-span-4 md:col-span-6 md:col-start-4 flex flex-col gap-6 fade-rise mt-12 md:mt-32 group relative mb-section-gap">
                <div className="relative w-full aspect-video bg-surface-container-high rounded-lg overflow-hidden shimmer-bg ambient-shadow">
                  <img
                    alt={card3?.title ?? 'Exterior edificio'}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={getOpportunityImage(card3, FALLBACK_IMAGES.card3)}
                  />
                  <div className="absolute bottom-6 left-6 bg-secondary-container text-on-secondary-container font-sticker-badge text-sticker-badge py-2 px-4 rounded-full italic transform -rotate-2 shadow-lg z-10">
                    ULTRA GANGA
                  </div>
                </div>

                <div className="flex flex-col items-center text-center gap-2 mx-auto max-w-md">
                  <h2 className="font-headline-md text-headline-md text-primary mt-2">{card3?.title ?? 'Dúplex con Terraza Privada'}</h2>
                  <p className="font-body-md text-body-md text-on-surface-variant flex items-center justify-center gap-2 w-full">
                    130m2 <span className="text-outline-variant">•</span> 3 Hab <span className="text-outline-variant">•</span> 2 Baños
                  </p>
                  <div className="font-headline-lg-mobile text-headline-lg-mobile md:font-headline-lg md:text-headline-lg text-primary tracking-tight mt-2">
                    {formatOpportunityPrice(card3)} <span className="font-body-md text-body-md text-on-surface-variant font-normal">/ mes</span>
                  </div>
                  <a
                    className="btn-shine bg-primary text-on-primary font-label-md text-label-md px-10 py-4 rounded uppercase tracking-widest hover:bg-primary-container transition-colors duration-300 mt-4"
                    href={card3?.originalUrl ?? '#'}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver en la web
                  </a>
                </div>
              </article>
            </section>
          </main>
        )}
      </div>

      <Footer />
    </div>
  )
}
