const PRIMARY = '#23376e';

const services = [
  {
    title: 'Mesa de Partes Virtual',
    description: 'Trámites documentarios en línea',
    href: '#', // Reemplazar con URL real
  },
  {
    title: 'Sistema de Gestión Documental (SGD)',
    description: 'Gestión electrónica de documentos',
    href: '#', // Reemplazar con URL real
  },
  {
    title: 'Mesa de Partes Digital',
    description: 'Recepción y seguimiento de documentos',
    href: '#', // Reemplazar con URL real
  },
];

function Landing() {
  return (
    <div className="min-h-screen bg-white">
      <header className="px-6 md:px-10 py-8 border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-semibold" style={{ color: PRIMARY }}>
            Portal de Servicios
          </h1>
        </div>
      </header>

      <main className="px-6 md:px-10 py-10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">Accede a los servicios</h2>
            <p className="mt-2 text-gray-500">Selecciona una opción para continuar</p>
          </div>

          <div className="grid gap-4 sm:gap-6 md:gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <a
                key={s.title}
                href={s.href}
                className="group relative rounded-xl border border-gray-200 bg-white p-5 transition-colors hover:border-gray-300"
              >
                <h3 className="text-base md:text-lg font-medium text-gray-900">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm text-gray-500">{s.description}</p>
                <span
                  className="mt-4 inline-flex items-center text-sm font-medium"
                  style={{ color: PRIMARY }}
                >
                  Ingresar
                  <svg
                    className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </span>
                <span
                  className="pointer-events-none absolute inset-0 rounded-xl"
                  style={{ boxShadow: `0 0 0 0 rgba(0,0,0,0)`, transition: 'box-shadow .2s ease' }}
                />
              </a>
            ))}
          </div>
        </div>
      </main>

      <footer className="px-6 md:px-10 py-8 border-t border-gray-100">
        <div className="max-w-6xl mx-auto text-xs text-gray-500">
         © {new Date().getFullYear()} Portal de Servicios
        </div>
      </footer>
    </div>
  );
}

export default Landing;