import { notFound } from "next/navigation";
import { AboutModal, AboutSection } from "@/components/about";
import { Commissions } from "@/components/commissions";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Portfolio } from "@/components/portfolio";
import { Banner, ProfileCard, StatusBar } from "@/components/profile";
import { Providers } from "@/components/providers";
import { SectionTabs } from "@/components/section-tabs";
import { SmoothScroll } from "@/components/smooth-scroll";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  return (
    <Providers lang={lang} dict={getDictionary(lang)}>
      <Header />
      <SmoothScroll>
        <main id="top">
          <Banner />
          <div className="mx-auto grid max-w-[1440px] gap-x-12 px-4 sm:px-7 lg:grid-cols-[300px_minmax(0,1fr)] lg:px-12">
            <aside className="lg:sticky lg:top-[216px] lg:self-start">
              <ProfileCard />
            </aside>
            <div id="main-col" className="mt-10 min-w-0 lg:mt-0">
              <StatusBar />
              <div className="mt-6 lg:mt-8">
                <SectionTabs />
                <Commissions />
                <Portfolio />
                <AboutSection />
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </SmoothScroll>
      <AboutModal />
    </Providers>
  );
}
