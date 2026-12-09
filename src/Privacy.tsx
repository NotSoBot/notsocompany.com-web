import type { ReactNode } from 'react';

import companyLogo from './assets/logos/NotSoCompanyLogo.svg';
import { ANALYTICS_DOMAIN, COMPANY_NAME, CONTACT_EMAIL, LEGAL_NAME } from './constants';
import { LINK_CLASS_NAME, Page } from './Layout';


// privacy.html's title and description say the same, keep them in sync
export const PRIVACY_TITLE = 'Privacy Policy';
export const PRIVACY_UPDATED = 'December 8, 2026';

// the address NotSoBot's terms and privacy policy give for the company
const COMPANY_ADDRESS = '254 Chapman Rd, Ste 208 #8692 Newark, Delaware 19702';

const LINK = `text-brand-text ${LINK_CLASS_NAME}`;


// notsocompany.com/privacy: this site, and the analytics it, notsobot.com, notsostudio.com, notsogames.com, notsosafety.com and nsb.gg load from oasis.notsocompany.com.
// NotSoBot itself (the bot, the dashboard, logging in) is covered by notsobot.com/legal/privacy
export function Privacy() {
  return (
    <Page wide>
      <header className='flex flex-col items-center gap-3 rounded-t-lg bg-deep px-8 py-8 text-center'>
        <a href='/' aria-label={COMPANY_NAME}>
          <img src={companyLogo} alt='' className='w-24'/>
        </a>
        <h1 className='text-2xl font-semibold text-white'>{PRIVACY_TITLE}</h1>
        <p className='text-xs text-subtle'>Last updated {PRIVACY_UPDATED}</p>
      </header>
      <article className='flex flex-col gap-6 px-5 pt-5 pb-6 text-sm leading-relaxed text-muted sm:px-8 [&_p]:max-w-prose'>
        <p>
          This policy covers notsocompany.com and the website analytics on notsocompany.com, notsobot.com, notsostudio.com, notsogames.com, notsosafety.com and nsb.gg, which run on {ANALYTICS_DOMAIN}.
          NotSoBot itself, meaning the bot, its dashboard and logging in with Discord, is covered by <a className={LINK} href='https://notsobot.com/legal/privacy'>NotSoBot's Privacy Policy</a>.
        </p>

        <Section title='Who we are'>
          <p>{LEGAL_NAME} (doing business as {COMPANY_NAME}), a Delaware limited liability company, {COMPANY_ADDRESS}. We run NotSoBot (notsobot.com and nsb.gg), NotSoStudio (notsostudio.com), NotSoGames (notsogames.com), NotSoFish (notsofish.com), NotSoSpace (notsospace.com) and NotSoSafety (notsosafety.com).</p>
        </Section>

        <Section title='notsocompany.com'>
          <p>
            This site counts visits with the analytics described below and sets no cookies. Its fonts and images come from notsocompany.com itself.
            Like every site on Cloudflare, Cloudflare handles your IP address to deliver the page and protect it from attacks.
          </p>
        </Section>

        <Section title='Analytics on notsocompany.com, notsobot.com, notsostudio.com, notsogames.com, notsosafety.com and nsb.gg'>
          <p>
            We count visits with <a className={LINK} href='https://umami.is'>Umami</a>, an open-source analytics tool that we host ourselves at {ANALYTICS_DOMAIN}.
            For each page view it records:
          </p>
          <ul className='flex list-disc flex-col gap-1 pl-5'>
            <li>the page's address and the site that linked to it</li>
            <li>your browser, operating system, device type, screen size and language</li>
            <li>your approximate location (country, region and city), worked out from your IP address</li>
          </ul>
          <p>
            On notsobot.com it also records when you click a button to add NotSoBot and when you finish adding it to a server, along with which part of the site or which other site the invite came from.
            It records when you start logging in with Discord, along with which button or page you started from, and when the login finishes, but not who logged in.
            It also records when you click a button there that opens NotSoBot's store on Discord, along with which plan or credit pack the button was for, but not who clicked it or whether anything was bought.
            It records when a search on the commands page finds nothing, along with what was searched for, shortened to 50 characters and with anything that looks like an ID, email address or IP address taken out.
            It records when you open a page that doesn't exist, along with its address (with the same things taken out), and when you change the site's language in the footer, along with which language you changed from and to.
          </p>
          <p>
            On nsb.gg it records when you download a file or click a link to NotSoBot, along with the kind of file (image, video or audio), but not which file.
            nsb.gg's own server also counts when Discord loads a preview of an nsb.gg link and when a file is downloaded from cdn.nsb.gg, along with the kind and format of the file (for example a PNG image) and whether it still exists, but not which file.
            These counts are sent by the server, not your browser, so they include nothing about you: not your IP address, browser or account.
          </p>
          <p>
            Page addresses are shortened before they're sent: server, member and file IDs and anything typed into a search box are left out (apart from the commands page searches described above), the language of notsobot.com's pages is recorded separately, and nothing after the address of a login page is sent.
          </p>
          <p>
            It doesn't use cookies or store anything in your browser, and it doesn't keep your IP address.
            To count visitors it uses an identifier made from your IP address and browser that changes every month, so visits can't be followed from one month to the next.
            None of it is linked to your Discord account, even when you're logged in to the dashboard.
          </p>
        </Section>

        <Section title='Who sees it'>
          <p>
            Only us. The analytics stay on our own servers, aren't shared or sold, and aren't used for advertising.
            We use them to see which pages people visit and where they come from.
          </p>
        </Section>

        <Section title='How long we keep it'>
          <p>
            We keep analytics so we can see how traffic changes over time, and they're part of our encrypted database backups.
            Since they aren't tied to your name, account or IP address, we can't look up or remove one person's visits.
          </p>
        </Section>

        <Section title='Your choices'>
          <p>
            You can block {ANALYTICS_DOMAIN} with any content blocker, and notsocompany.com, notsobot.com, notsostudio.com, notsogames.com, notsosafety.com and nsb.gg work the same without it.
            A content blocker doesn't stop nsb.gg's server-side counts of link previews and downloads, which say nothing about who you are.
          </p>
        </Section>

        <Section title='Changes and contact'>
          <p>
            If this policy changes, we'll update it here and change the date at the top.
            Questions can be sent to <a className={LINK} href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </Section>
      </article>
    </Page>
  );
}


function Section({ title, children }: {title: string, children: ReactNode}) {
  return (
    <section className='flex flex-col gap-2'>
      <h2 className='text-lg font-semibold text-white'>{title}</h2>
      {children}
    </section>
  );
}
