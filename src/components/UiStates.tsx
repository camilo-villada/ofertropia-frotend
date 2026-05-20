import type { ReactNode } from 'react'

export function PageMain({ children }: { children: ReactNode }) {
  return (
    <main className="flex-grow w-full max-w-screen-2xl mx-auto px-margin-mobile md:px-margin-desktop py-section-gap">
      {children}
    </main>
  )
}

export function LoadingState() {
  return (
    <section className="mb-section-gap">
      <h2 className="font-headline-md text-headline-md text-primary mb-12">Buscando joyas ocultas...</h2>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        <div className="md:col-span-8 flex flex-col gap-4">
          <div className="w-full aspect-[16/9] rounded-DEFAULT shimmer"></div>
          <div className="flex flex-col gap-2 mt-4">
            <div className="h-8 w-3/4 shimmer rounded-DEFAULT"></div>
            <div className="h-4 w-1/2 shimmer rounded-DEFAULT mt-2"></div>
            <div className="h-4 w-1/4 shimmer rounded-DEFAULT"></div>
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col gap-4 md:mt-asymmetric-offset">
          <div className="w-full aspect-square rounded-DEFAULT shimmer"></div>
          <div className="flex flex-col gap-2 mt-4">
            <div className="h-6 w-4/5 shimmer rounded-DEFAULT"></div>
            <div className="h-4 w-2/3 shimmer rounded-DEFAULT mt-2"></div>
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col gap-4 mt-12">
          <div className="w-full aspect-[4/5] rounded-DEFAULT shimmer"></div>
          <div className="flex flex-col gap-2 mt-4">
            <div className="h-6 w-full shimmer rounded-DEFAULT"></div>
            <div className="h-4 w-1/2 shimmer rounded-DEFAULT mt-2"></div>
          </div>
        </div>

        <div className="md:col-span-8 flex flex-col gap-4 mt-24">
          <div className="w-full aspect-[21/9] rounded-DEFAULT shimmer"></div>
          <div className="flex flex-col gap-2 mt-4">
            <div className="h-8 w-2/3 shimmer rounded-DEFAULT"></div>
            <div className="h-4 w-1/3 shimmer rounded-DEFAULT mt-2"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <section className="flex flex-col items-center justify-center text-center py-24 px-4 bg-surface-container-low rounded-xl">
      <div className="w-32 h-32 mb-8 text-secondary/30">
        <span
          className="material-symbols-outlined !text-[128px]"
          data-icon="broken_image"
          style={{ fontVariationSettings: "'FILL' 0" }}
        >
          broken_image
        </span>
      </div>
      <h1 className="font-display-xl text-display-xl text-primary mb-6 max-w-3xl">Vaya, se nos ha escapado esta oferta</h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mb-12">
        Parece que la conexión se ha interrumpido o la página que buscas ya no está disponible. El mercado
        editorial inmobiliario se mueve rápido.
      </p>
      <button
        className="bg-primary text-on-primary font-label-md text-label-md px-8 py-4 rounded-full shine-hover transition-transform hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20"
        onClick={onRetry}
        type="button"
      >
        Reintentar
      </button>
    </section>
  )
}
