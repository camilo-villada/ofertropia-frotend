import { Footer } from '../components/Footer'
import { TopNavBar } from '../components/TopNavBar'
import { ErrorState, LoadingState, PageMain } from '../components/UiStates'
import { useTopBargains } from '../hooks/useOpportunities'
import { formatOpportunityPrice, getOpportunityImage } from '../utils/opportunityView'

const FALLBACK_IMAGES = {
  featured:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuDkDxQ_MKs-k1-N0vhWz1N3XyYbbzSHTJlDdGLJ1EFvz4-EPjGW_A4VTwNlU3ccfRh7h2jSlU79nHdEnNFxpSN6cwt8IHG8MI3H0nmopUtDNgnv2P6Eywp84OhvS4XjROOMoYuZp9pTPOcWLCgbitpophda7iOTiY-jFr3sEgki70VYg5e3OGFdfjnzhWXdSjlWpV09Ie1eUBE_-VSL0Uz8prgTXVopMvojNDF5h2cgvqxn14n2FwBj32zDoxyDQNilNhb5CLPOxxU',
  card1:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAllLBxryFCunF6882S2XyxEm8qy5NmYRuMjslsa28MwJZkOBIg8ShLMX65Xv9QpGFK9OdM-8WgTCkr0HOZ-a7_TcMDLB7Qqejp-AM7jR56GUt8dN_Kn0_41LYwpxVk6kCv0ISYq-nHg3nfJRfdp7wrGKcbjSXn_BLKc0EH_UawLlIuMeSO0zTL_y0o8Nzlwy0hAn48v1krGTuR32MuxY43K4WtrYOeonBOrsA-TOSgafOwCUlM5in06xxha1x3qQZzkaKTLMTdXgs',
  card2:
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAyldxzDsNMxVK-tqsd7bcbVhxlvyiZLtXt-1EGm8sPkikWwbsDi3Ux8mRsXeAsFAMrPuztqy1X1m9n_aGXsH__bjt7CrEM-13gq70-TCNz8ryqmCaIurPd_wxsaLtwaf_pEcz8eyDIxuQ1t_0H6FcshxdkwjhWRhD7QXe3d2Z8kJqyERVzzjS-o9tiXSvWmmv65DqZIqZFAi_Ihuq6F7idNaNRVOFsAYr_2G8SC3lIH_VJaXF-p4_gUqlBd_pe5LbMZEq03hcT6kzM',
}

export function GangasPage() {
  const { data, isLoading, isError, refetch } = useTopBargains()

  const featured = data?.[0]
  const card1 = data?.[1]
  const card2 = data?.[2]

  return (
    <div className="bg-background text-on-background antialiased selection:bg-tertiary-fixed selection:text-on-tertiary-fixed min-h-screen flex flex-col">
      <TopNavBar />

      {isLoading ? (
        <PageMain>
          <LoadingState />
        </PageMain>
      ) : isError ? (
        <PageMain>
          <ErrorState onRetry={() => refetch()} />
        </PageMain>
      ) : (
        <main className="flex-grow max-w-screen-2xl mx-auto w-full">
          <section className="px-margin-mobile md:px-margin-desktop pt-24 pb-16 md:pt-32 md:pb-24">
            <h1 className="font-display-xl text-display-xl text-primary max-w-4xl text-balance">Selección del Editor: Top Gangas</h1>
            <p className="mt-8 font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              Propiedades excepcionales a precios inigualables. Una selección curada de oportunidades inmobiliarias que no durarán mucho en
              el mercado.
            </p>
          </section>

          <section className="px-margin-mobile md:px-margin-desktop mb-section-gap">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter group cursor-pointer">
              <div className="md:col-span-8 relative img-zoom-container rounded-DEFAULT overflow-hidden shadow-[0_20px_40px_-15px_rgba(0,52,52,0.04)]">
                <img
                  alt={featured?.title ?? 'Featured apartment'}
                  className="w-full h-[500px] md:h-[700px] object-cover"
                  src={getOpportunityImage(featured, FALLBACK_IMAGES.featured)}
                />
                <div className="absolute top-6 left-6 z-10 bg-tertiary-fixed text-on-tertiary-fixed font-sticker-badge text-sticker-badge italic px-4 py-2 rotate-[-4deg] shadow-md group-hover:-translate-y-1 group-hover:rotate-[-6deg] transition-all duration-300">
                  ULTRA GANGA
                </div>
              </div>

              <div className="md:col-span-4 flex flex-col justify-end md:-ml-asymmetric-offset relative z-10 md:pb-12">
                <div className="bg-surface-container border border-surface-container-high p-8 md:p-12 rounded-DEFAULT shadow-[0_20px_40px_-15px_rgba(0,52,52,0.06)] group-hover:-translate-y-2 transition-transform duration-500">
                  <div className="font-label-md text-label-md text-secondary tracking-widest uppercase mb-4">Madrid, Centro</div>
                  <h2 className="font-headline-lg text-headline-lg text-primary mb-6 text-balance">
                    {featured?.title ?? 'Ático Luminoso con Terraza Panorámica'}
                  </h2>
                  <div className="flex items-end gap-4 mb-8">
                    <span className="font-display-lg text-display-lg text-primary leading-none">{formatOpportunityPrice(featured)}</span>
                    <span className="font-body-md text-body-md text-on-surface-variant line-through mb-2">550.000€</span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-10 border-t border-outline-variant/30 pt-6">
                    <div>
                      <span className="block font-label-md text-label-md text-on-surface-variant mb-1">SUPERFICIE</span>
                      <span className="font-body-md text-body-md text-primary font-medium">120 m²</span>
                    </div>
                    <div>
                      <span className="block font-label-md text-label-md text-on-surface-variant mb-1">HABITACIONES</span>
                      <span className="font-body-md text-body-md text-primary font-medium">3 Habitaciones</span>
                    </div>
                  </div>
                  <a
                    className="btn-shine w-full bg-primary text-on-primary font-label-md text-label-md py-5 px-6 rounded-DEFAULT flex justify-center items-center gap-2 hover:bg-primary-container transition-colors duration-300"
                    href={featured?.originalUrl ?? '#'}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver en la web
                    <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="px-margin-mobile md:px-margin-desktop mb-section-gap">
            <h3 className="font-headline-md text-headline-md text-primary mb-12 border-b border-surface-container-high pb-4">Más Oportunidades</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter gap-y-16">
              <div className="group cursor-pointer">
                <div className="relative img-zoom-container rounded-DEFAULT overflow-hidden mb-6 aspect-[4/3]">
                  <img
                    alt={card1?.title ?? 'Apartment interior'}
                    className="w-full h-full object-cover"
                    src={getOpportunityImage(card1, FALLBACK_IMAGES.card1)}
                  />
                  <div className="absolute top-4 left-4 z-10 bg-secondary-container text-secondary font-sticker-badge text-sticker-badge italic px-3 py-1.5 rotate-[3deg] shadow-sm group-hover:scale-110 transition-transform duration-300">
                    GANGA
                  </div>
                </div>
                <div className="px-2">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-headline-md text-headline-md text-primary leading-tight max-w-[70%]">{card1?.title ?? 'Loft Industrial Reformado'}</h4>
                    <span className="font-headline-md text-headline-md text-primary">{formatOpportunityPrice(card1)}</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6">Barcelona, El Born • 85 m² • 1 Hab</p>
                  <a
                    className="font-label-md text-label-md text-primary hover:text-secondary border-b border-primary hover:border-secondary pb-1 transition-colors duration-300 flex items-center gap-1 w-fit"
                    href={card1?.originalUrl ?? '#'}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver detalles <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                  </a>
                </div>
              </div>

              <div className="group cursor-pointer md:mt-16">
                <div className="relative img-zoom-container rounded-DEFAULT overflow-hidden mb-6 aspect-[4/3]">
                  <img
                    alt={card2?.title ?? 'Apartment exterior'}
                    className="w-full h-full object-cover"
                    src={getOpportunityImage(card2, FALLBACK_IMAGES.card2)}
                  />
                  <div className="absolute top-4 right-4 z-10 bg-tertiary-fixed text-on-tertiary-fixed font-sticker-badge text-sticker-badge italic px-3 py-1.5 rotate-[-2deg] shadow-sm group-hover:-translate-y-1 transition-transform duration-300">
                    ULTRA GANGA
                  </div>
                </div>
                <div className="px-2">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-headline-md text-headline-md text-primary leading-tight max-w-[70%]">{card2?.title ?? 'Chalet Modernista con Jardín'}</h4>
                    <span className="font-headline-md text-headline-md text-primary">{formatOpportunityPrice(card2)}</span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-6">Valencia, Rocafort • 210 m² • 4 Hab</p>
                  <a
                    className="font-label-md text-label-md text-primary hover:text-secondary border-b border-primary hover:border-secondary pb-1 transition-colors duration-300 flex items-center gap-1 w-fit"
                    href={card2?.originalUrl ?? '#'}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Ver detalles <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      <Footer />
    </div>
  )
}
