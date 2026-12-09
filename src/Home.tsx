import { ArrowUpRight, Fish, Gamepad2, LayoutGrid, Plus, ShieldCheck, WandSparkles, type LucideIcon } from 'lucide-react';

import companyLogo from './assets/logos/NotSoCompanyLogo.svg';
import notSoFishLogo from './assets/logos/NotSoFishLogo.svg';
import notSoBotLogo from './assets/logos/NotSoLogo.svg';
import notSoGamesLogo from './assets/logos/NotSoGamesLogo.svg';
import notSoSafetyLogo from './assets/logos/NotSoSafetyLogo.svg';
import notSoSpaceLogo from './assets/logos/NotSoSpaceLogo.svg';
import notSoStudioLogo from './assets/logos/NotSoStudioLogo.svg';
import { COMPANY_NAME } from './constants';
import { LINK_CLASS_NAME, Page } from './Layout';
import { useLogoEffect } from './lib/logoEffects';


interface Product {
  name: string,
  // the product's own site, where its whole row goes
  href: string,
  // one line: what it is. The rest is on its own site
  pitch: string,
  logo: string,
  // NotSoBot's logo swaps through its effects while its row is hovered, like nsb.gg's and notsobot.com's
  logoEffects?: boolean,
  // the one thing to do there, a button from `sm` up (a phone's row is the link itself)
  action: {label: string, href: string, icon: LucideIcon},
  // the flagship's action is the page's one primary button, the others stay quiet so the names carry the list
  primary?: boolean,
  // quiet text links under the pitch
  links?: Array<{label: string, href: string}>,
}

interface ProductGroup {
  title: string,
  products: Array<Product>,
}

// what the company owns, grouped by Apps vs Models. A new one is one more entry: a row is
// about 70px beside its button and 90px on a phone (the pitch takes two lines there). The marks are each site's own, copied as they are (the NSS and NSG plates
// from notsostudio.com-web and notsobot.com-web src/assets/logos, NotSoSafetyLogo.svg from notsoart/notsosafety-logo/notsosafety-mark-dark.svg,
// NotSoFishLogo.svg from notsoart/notsofish-logo/notsofish-mark-dark.svg, and NotSoSpaceLogo.svg from notsoart/notsospace-logo/notsospace-mark-dark.svg)
const PRODUCT_GROUPS: Array<ProductGroup> = [
  {
    title: 'Apps',
    products: [
      {
        name: 'NotSoBot',
        href: 'https://notsobot.com',
        pitch: 'The Discord bot for editing images, gifs, audio and video.',
        logo: notSoBotLogo,
        logoEffects: true,
        action: {label: 'Add NotSoBot', href: 'https://notsobot.com/invite?src=company', icon: Plus},
        primary: true,
        // nsb.gg is its short links and file host. Its own terms and privacy policy name Not So LLC (d/b/a NotSoCompany)
        // as its operator
        links: [
          {label: 'nsb.gg', href: 'https://nsb.gg'},
          {label: 'Terms', href: 'https://notsobot.com/legal/tos'},
          {label: 'Privacy', href: 'https://notsobot.com/legal/privacy'},
        ],
      },
      {
        // notso.studio redirects to it
        name: 'NotSoStudio',
        href: 'https://notsostudio.com',
        pitch: 'A media editor in your browser.',
        logo: notSoStudioLogo,
        action: {label: 'Open the editor', href: 'https://notsostudio.com/editor', icon: WandSparkles},
      },
      {
        // notso.games redirects to it
        name: 'NotSoGames',
        href: 'https://notsogames.com',
        pitch: 'Multiplayer and solo games in your browser.',
        logo: notSoGamesLogo,
        action: {label: 'Play now', href: 'https://notsogames.com/play', icon: Gamepad2},
      },
      {
        // notso.fish redirects to it
        name: 'NotSoFish',
        href: 'https://notsofish.com',
        pitch: '3D multiplayer fishing and live aquariums.',
        logo: notSoFishLogo,
        action: {label: 'Explore cove', href: 'https://notsofish.com', icon: Fish},
      },
      {
        // notso.space redirects to it
        name: 'NotSoSpace',
        href: 'https://notsospace.com',
        pitch: 'Profiles, stats and account hub across our apps.',
        logo: notSoSpaceLogo,
        action: {label: 'Open Space', href: 'https://notsospace.com', icon: LayoutGrid},
      },
    ],
  },
  {
    title: 'Models',
    products: [
      {
        name: 'NotSoSafety',
        href: 'https://notsosafety.com',
        pitch: 'An open-source media safety classifier.',
        logo: notSoSafetyLogo,
        action: {label: 'View models', href: 'https://notsosafety.com/models', icon: ShieldCheck},
      },
    ],
  },
];


// notsocompany.com/ itself, one card like nsb.gg's home page
export function Home() {
  return (
    <Page>
      <header className='flex flex-col items-center gap-2.5 rounded-t-lg bg-deep px-8 py-6 text-center'>
        <img src={companyLogo} alt='' className='w-28'/>
        <h1 className='text-2xl font-semibold text-white'>{COMPANY_NAME}</h1>
      </header>
      <div className='flex flex-col gap-4 px-3 pt-4 pb-3 sm:px-4 sm:pb-4'>
        {PRODUCT_GROUPS.map((group) => (
          <section key={group.title} className='flex flex-col gap-2'>
            {/* on the rows' own left edge, so it reads as their heading */}
            <h2 className='px-3 font-sans text-sm font-semibold text-subtle sm:px-4'>{group.title}</h2>
            {/* one list, not a card each: hairlines between the rows, every name on the same left edge */}
            <ul className='divide-y divide-line overflow-hidden rounded-lg bg-surface-2'>
              {group.products.map((product) => <ProductRow key={product.name} product={product}/>)}
            </ul>
          </section>
        ))}
      </div>
    </Page>
  );
}


// the whole row is the link to the product's site (the name's link stretched over it), its button and text links sit
// above that. Below `sm` there's no room for a button beside the text, so the row shows an arrow instead
function ProductRow({ product }: {product: Product}) {
  const { effect, handlers } = useLogoEffect();
  const Icon = product.action.icon;
  return (
    <li
      className='relative flex items-center gap-3 px-3 py-3 transition-colors duration-150 hover:bg-surface-3/40 has-[[data-row-link]:focus-visible]:outline-2 has-[[data-row-link]:focus-visible]:-outline-offset-2 has-[[data-row-link]:focus-visible]:outline-brand sm:px-4'
      {...((product.logoEffects) ? handlers : undefined)}
    >
      {/* one slot for every mark (the plates are 2:1, NotSoBot's is square), so the names line up */}
      <img src={(product.logoEffects && effect) || product.logo} alt='' className='h-10 w-16 shrink-0 object-contain'/>
      <div className='flex min-w-0 flex-1 flex-col gap-0.5'>
        <h3 className='font-display text-lg leading-6 font-semibold text-white'>
          <a data-row-link className='outline-none after:absolute after:inset-0' href={product.href}>{product.name}</a>
        </h3>
        {/* balanced, so a pitch that takes two lines never leaves a word or two alone on the second */}
        <p className='text-sm text-balance text-muted'>{product.pitch}</p>
        {(product.links) ? (
          <nav className='mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-subtle' aria-label={`${product.name} links`}>
            {product.links.map((link, index) => (
              <span key={link.href} className='flex items-center gap-x-2'>
                {(index) ? <span aria-hidden='true'>·</span> : null}
                {/* a 40px tall touch area on a 16px line, the extra reaches over the row's own padding */}
                <a className={`relative z-10 -my-3 py-3 ${LINK_CLASS_NAME}`} href={link.href}>{link.label}</a>
              </span>
            ))}
          </nav>
        ) : null}
      </div>
      <a
        className={`btn btn-sm relative z-10 hidden h-9 shrink-0 sm:inline-flex ${(product.primary) ? 'btn-primary' : 'btn-secondary'}`}
        href={product.action.href}
      >
        <Icon className='size-4'/>
        {product.action.label}
      </a>
      <ArrowUpRight aria-hidden='true' className='size-4 shrink-0 text-subtle sm:hidden'/>
    </li>
  );
}
