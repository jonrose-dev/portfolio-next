import { CatGif } from '../components/cat-gif';
import { GitLog, Image, TerminalEmulator, Text } from '../components';

const className = {
  link: 'underline underline-offset-4 decoration-2 hover:opacity-70',
  contactLink: 'inline-block py-2',
  paragraph: 'leading-relaxed',
  section: 'w-[90vw] max-w-[1120px] mx-auto',
};

const Home = () => {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 focus:z-50 focus:bg-white focus:text-black focus:p-4"
      >
        Skip to main content
      </a>
      <CatGif />
      <header className="flex flex-col items-center bg-[#0067b1] text-white pt-7 pb-14 sm:pb-20">
        <div className="w-[90vw] max-w-4xl">
          <nav className="flex items-center justify-between" aria-label="Page navigation">
            <Text as="span" className="py-3 font-bold">
              Jon Rose
            </Text>
            <ul className="flex gap-x-7 list-none p-0 m-0">
              <li>
                <a href="#work" className="block py-3">
                  <Text as="span" className={className.link}>
                    Work
                  </Text>
                </a>
              </li>
              <li>
                <a href="#freelance" className="block py-3">
                  <Text as="span" className={className.link}>
                    Freelance
                  </Text>
                </a>
              </li>
              <li>
                <a
                  href="https://jonrose.dev/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="block py-3"
                  aria-label="Resume (PDF, opens in new tab)"
                >
                  <Text as="span" className={className.link}>
                    Resume
                  </Text>
                </a>
              </li>
            </ul>
          </nav>
          <div className="flex items-end justify-between gap-x-10 pt-7">
            <div className="flex-1 pb-8 lg:pb-12">
              <Text as="h1" size="xl" className="lg:text-7xl">
                Oh,
                <br />
                Hello There!
              </Text>
              <Text size="md" className="mt-7">
                My name is Jon Rose, and I&apos;m a player-coach engineering leader. I build
                engineering teams, grow strong leaders, and still ship production code.
              </Text>
            </div>
            <Image
              src="/images/me.webp"
              height={330}
              width={330}
              alt="cartoon version of me at a computer"
              className="hidden lg:block relative z-10 shrink-0 w-[330px] -mb-4"
              priority
            />
          </div>
        </div>
        <TerminalEmulator />
      </header>
      <main id="main-content">
        <section
          id="work"
          className="bg-[rgb(248,248,250)] text-[#001c3d] py-16 sm:py-24"
          aria-labelledby="work-heading"
        >
          <div className={className.section}>
            <Text as="h2" id="work-heading" size="xl">
              American Express
            </Text>
            <Text size="md" className="mt-4">
              VP of Engineering, Expense Management. 2026 – Present
            </Text>
            <div className="grid lg:grid-cols-[1fr_420px] gap-12 lg:gap-20 pt-8 sm:pt-14">
              <div className="flex flex-col gap-y-6">
                <Text size="md" className={className.paragraph}>
                  I lead Expense Management engineering for American Express Corporate, a team of
                  nearly 40 engineers. I came to Amex when it acquired Center in April 2025, and the
                  team has roughly doubled since then. A big part of that growth was hiring
                  experienced engineers who had led people before, giving them time to learn the
                  domain and earn trust, and then moving them into Director roles. Today three
                  Directors of Engineering and a Bill Pay lead report to me.
                </Text>
                <Text size="md" className={className.paragraph}>
                  American Express Corporate is a brand new platform, and we built it from the
                  ground up: everything from ERP integrations to payments to virtual cards. We
                  shipped to our first customers on June 30, 2026 and launched publicly on September
                  30, both on schedule. We ship to production twice a week, with nightly promotion
                  between environments and feature flags to keep risk low.
                </Text>
                <Text size="md" className={className.paragraph}>
                  I still write code, too. I merged nearly 150 pull requests in 2026 across web,
                  mobile, backend services, and our deployment pipelines.
                </Text>
              </div>
              <GitLog />
            </div>
          </div>
        </section>
        <section
          id="freelance"
          className="bg-black text-white py-16 sm:py-20"
          aria-labelledby="freelance-heading"
        >
          <div className={`${className.section} grid lg:grid-cols-2 items-center gap-12 lg:gap-16`}>
            <div>
              <Text as="h2" id="freelance-heading" size="lg" className="mb-6">
                Freelance
              </Text>
              <Text size="md" className={className.paragraph}>
                Outside of Amex, I take on the occasional freelance project. Most recently I
                designed and built the website for{' '}
                <a
                  href="https://alwaysshiningaba.com/"
                  target="_blank"
                  rel="noreferrer"
                  className={className.link}
                >
                  Always Shining ABA
                  <span className="sr-only"> (opens in new tab)</span>
                </a>
                , a therapy practice in North Jersey. It&apos;s a Next.js site, and I also set up
                its hosting and deployment on AWS S3 and CloudFront.
              </Text>
            </div>
            <Image
              src="/images/always-shining-aba.webp"
              height={700}
              width={1202}
              alt="Always Shining ABA home page"
              className="rounded-lg overflow-hidden"
            />
          </div>
        </section>
        <section
          className="bg-[#156620] text-white pt-16 sm:pt-24"
          aria-labelledby="contact-heading"
        >
          <div
            className={`${className.section} flex flex-col sm:flex-row sm:items-end justify-between`}
          >
            <div className="pb-4 sm:pb-20">
              <Text as="h2" id="contact-heading" size="xl" className="lg:text-8xl">
                Let&apos;s Chat!
              </Text>
              <a
                href="mailto:jon@jonrose.dev"
                className="inline-block mt-7 py-2"
                aria-label="Send me an email at jon@jonrose.dev"
              >
                <Text as="span" size="md" className={`${className.link} sm:text-3xl`}>
                  jon@jonrose.dev
                </Text>
              </a>
              <ul
                className="flex flex-col sm:flex-row gap-x-8 mt-4 list-none p-0 m-0"
                aria-label="Social media links"
              >
                <li>
                  <a
                    href="https://www.linkedin.com/in/jonathan-rose-dev/"
                    target="_blank"
                    rel="noreferrer"
                    className={className.contactLink}
                    aria-label="Visit my LinkedIn profile (opens in new tab)"
                  >
                    <Text as="span" size="md" className={className.link}>
                      LinkedIn
                    </Text>
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/jonrose-dev"
                    target="_blank"
                    rel="noreferrer"
                    className={className.contactLink}
                    aria-label="Visit my GitHub profile (opens in new tab)"
                  >
                    <Text as="span" size="md" className={className.link}>
                      GitHub
                    </Text>
                  </a>
                </li>
                <li>
                  <a
                    href="https://jonrose.dev/resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className={className.contactLink}
                    aria-label="Resume (PDF, opens in new tab)"
                  >
                    <Text as="span" size="md" className={className.link}>
                      Resume (PDF)
                    </Text>
                  </a>
                </li>
              </ul>
            </div>
            <Image
              src="/images/bye.webp"
              alt="Me Waving Goodbye"
              className="self-end shrink-0 w-[180px] sm:w-[220px] lg:w-[360px] -mt-20 sm:mt-0"
              height={360}
              width={360}
            />
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;
