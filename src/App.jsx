import { ArrowDown, ArrowUpRight, Code2, Download, Github, Linkedin, Mail } from 'lucide-react';

const profile = {
  github: 'https://github.com/salahstack',
  linkedin: 'https://www.linkedin.com/in/salaheddine-mjydila/',
  email: 'mailto:salaheddine.codes@gmail.com',
  cv: '/CV_Salaheddine_Mjydila_Full_Stack_Developer.pdf',
};

const projects = [
  {
    name: 'E-commerce API',
    type: 'Featured backend project',
    description: 'I built a REST API for a product catalog: categories, product search, price filters and consistent JSON responses. Seed data lets you try the catalog locally.',
    stack: ['Laravel', 'PHP', 'Eloquent', 'REST', 'SQL'],
    code: profile.github + '/E-COMMERCE-API',
    demo: profile.github + '/E-COMMERCE-API#how-to-verify',
    demoLabel: 'API examples',
  },
  {
    name: 'Bar Roma',
    type: 'Frontend project',
    description: 'A restaurant website with a menu that can be filtered by category, an interactive map and directions.',
    stack: ['React', 'Leaflet'],
    code: profile.github + '/bar-roma',
    demo: 'https://bar-roma.netlify.app/',
    demoLabel: 'Live demo',
  },
  {
    name: 'Dentora',
    type: 'Frontend prototype',
    description: 'A dental-supply storefront with a product catalog, favorites and a cart saved in the browser. No online payments.',
    stack: ['React', 'TypeScript'],
    code: profile.github + '/dentora',
    demo: 'https://dentora.netlify.app/',
    demoLabel: 'Live demo',
  },
];

const focus = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300';
const action = 'inline-flex min-h-11 items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors ' + focus;
const primary = action + ' bg-sky-300 text-zinc-950 hover:bg-sky-200';
const secondary = action + ' border border-zinc-700 text-zinc-100 hover:border-zinc-500 hover:bg-zinc-800';

const App = () => (
  <>
    <a href="#main" className={'sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 ' + primary}>Skip to content</a>
    <header className="sticky top-0 z-30 border-b border-zinc-800 bg-zinc-900/95 backdrop-blur">
      <div className="container flex min-h-16 flex-wrap items-center justify-between gap-x-3 py-2">
        <a href="#home" aria-label="Salaheddine Mjydila, home" className={'inline-flex min-h-11 min-w-11 items-center rounded-md ' + focus}>
          <img src="/images/logo.svg" alt="" width="34" height="34" />
        </a>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-3 text-sm text-zinc-300 sm:gap-6">
          {['Projects', 'About', 'Contact'].map((label, index) => (
            <a key={label} href={['#work', '#about', '#contact'][index]} className={'inline-flex min-h-11 items-center rounded px-1 hover:text-sky-200 ' + focus}>{label}</a>
          ))}
        </nav>
      </div>
    </header>

    <main id="main">
      <section id="home" className="container scroll-mt-24 py-10 sm:py-16 lg:grid lg:grid-cols-[1.25fr_1fr] lg:items-center lg:gap-16 lg:py-20">
        <div>
          <div className="flex items-center gap-3 text-sm text-zinc-300">
            <img className="h-14 w-14 rounded-xl object-cover lg:hidden" src="/images/avatar-1.webp" alt="Portrait of Salaheddine Mjydila" width="56" height="56" />
            <p className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />Open to internships and junior roles</p>
          </div>
          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Salaheddine Mjydila</h1>
          <p className="mt-2 text-2xl font-medium text-sky-300">Junior Backend Developer</p>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-zinc-300">I build REST APIs with Laravel, PHP and SQL. I study Computer Science at the University of Salerno and am currently learning Java and Spring Boot.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#work" className={primary}>View projects <ArrowDown size={16} aria-hidden="true" /></a>
            <a href={profile.cv} download className={secondary}>Download CV <Download size={16} aria-hidden="true" /></a>
          </div>
        </div>
        <img className="ml-auto hidden w-full max-w-[390px] rounded-[2rem] border border-zinc-700 object-cover lg:block" src="/images/hero-banner.webp" width="800" height="800" alt="Portrait of Salaheddine Mjydila" />
      </section>

      <section id="work" className="container scroll-mt-24 pb-16" aria-labelledby="projects-heading">
        <p className="text-sm font-semibold uppercase tracking-widest text-sky-300">Portfolio</p>
        <h2 id="projects-heading" className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Selected projects</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {projects.map(({name, type, description, stack, code, demo, demoLabel}, index) => (
            <article key={name} className={'rounded-2xl border p-5 sm:p-7 ' + (index === 0 ? 'border-sky-400/40 bg-gradient-to-br from-sky-950/60 to-zinc-800/60 sm:col-span-2' : 'border-zinc-700 bg-zinc-800/60')}>
              <p className="flex items-center gap-2 text-sm font-medium text-sky-200">{index === 0 && <Code2 size={18} aria-hidden="true" />}{type}</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">{name}</h3>
              <p className="mt-2 max-w-2xl leading-relaxed text-zinc-300">{description}</p>
              <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-2">
                {stack.map((tech) => <li key={tech} className="rounded-full bg-zinc-900/80 px-3 py-1 text-sm text-zinc-200">{tech}</li>)}
              </ul>
              <div className="mt-5 flex flex-wrap gap-2">
                <a className={secondary} href={code} aria-label={'GitHub code for ' + name}><Github size={16} aria-hidden="true" /> GitHub</a>
                <a className={index === 0 ? primary : secondary} href={demo} aria-label={demoLabel + ' for ' + name}>{demoLabel} <ArrowUpRight size={16} aria-hidden="true" /></a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="container scroll-mt-24 pb-16" aria-labelledby="about-heading">
        <div className="rounded-2xl border border-zinc-700 bg-zinc-800/50 p-5 sm:p-8">
          <h2 id="about-heading" className="text-3xl font-semibold tracking-tight">About me</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-zinc-300">I’m a Computer Science student at the University of Salerno, based in Campania. I trained in full-stack development and now focus on backend work: API design, data modeling and SQL.</p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-3">
            <div><dt className="font-semibold">Backend</dt><dd className="mt-1 text-zinc-300">Laravel, PHP, REST, MySQL</dd></div>
            <div><dt className="font-semibold">Frontend</dt><dd className="mt-1 text-zinc-300">React, TypeScript, Tailwind CSS</dd></div>
            <div><dt className="font-semibold">Currently learning</dt><dd className="mt-1 text-zinc-300">Java and Spring Boot</dd></div>
          </dl>
        </div>
      </section>

      <section id="contact" className="container scroll-mt-24 pb-16" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="text-3xl font-semibold tracking-tight">Contact</h2>
        <p className="mt-3 max-w-xl leading-relaxed text-zinc-300">Hiring for a junior backend role or internship? You can reach me by email or on LinkedIn.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a className={primary} href={profile.email}><Mail size={17} aria-hidden="true" /> Email me</a>
          <a className={secondary} href={profile.linkedin}><Linkedin size={17} aria-hidden="true" /> LinkedIn</a>
          <a className={secondary} href={profile.github}><Github size={17} aria-hidden="true" /> GitHub</a>
        </div>
      </section>
    </main>
    <footer className="border-t border-zinc-800">
      <div className="container flex flex-wrap items-center justify-between gap-3 py-5 text-sm text-zinc-400">
        <p>&copy; {new Date().getFullYear()} Salaheddine Mjydila</p>
        <a href="#home" className={'rounded px-1 py-2 hover:text-zinc-50 ' + focus}>Back to top</a>
      </div>
    </footer>
  </>
);

export default App;
