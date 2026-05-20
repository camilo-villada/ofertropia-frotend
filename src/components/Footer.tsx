export function Footer() {
  return (
    <footer className="bg-surface-container dark:bg-surface-container-high w-full mt-section-gap bg-surface-container-low dark:bg-surface-dim">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-12 gap-gutter max-w-screen-2xl mx-auto">
        <div className="font-headline-md text-headline-md font-bold text-primary dark:text-inverse-primary mb-6 md:mb-0">
          Ofertropia
        </div>

        <ul className="flex flex-wrap justify-center gap-6 font-label-md text-label-md">
          <li>
            <a
              className="text-on-surface-variant dark:text-outline-variant hover:text-secondary dark:hover:text-secondary-fixed transition-colors duration-200 opacity-100 hover:opacity-80 transition-opacity"
              href="#"
            >
              Privacidad
            </a>
          </li>
          <li>
            <a
              className="text-on-surface-variant dark:text-outline-variant hover:text-secondary dark:hover:text-secondary-fixed transition-colors duration-200 opacity-100 hover:opacity-80 transition-opacity"
              href="#"
            >
              Términos
            </a>
          </li>
          <li>
            <a
              className="text-on-surface-variant dark:text-outline-variant hover:text-secondary dark:hover:text-secondary-fixed transition-colors duration-200 opacity-100 hover:opacity-80 transition-opacity"
              href="#"
            >
              Contacto
            </a>
          </li>
          <li>
            <a
              className="text-on-surface-variant dark:text-outline-variant hover:text-secondary dark:hover:text-secondary-fixed transition-colors duration-200 opacity-100 hover:opacity-80 transition-opacity"
              href="#"
            >
              Listados
            </a>
          </li>
        </ul>

        <div className="font-body-md text-body-md text-on-surface-variant dark:text-on-surface mt-6 md:mt-0 text-center md:text-right">
          © 2024 Ofertropia. Editorial Apartment Catalog.
        </div>
      </div>
    </footer>
  )
}
