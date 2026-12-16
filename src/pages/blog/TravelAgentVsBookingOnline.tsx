import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Layout } from "@/components/Layout";
import { SEOHead } from "@/components/SEOHead";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";
import { AUTHOR, ORG_REF, HOSTNAME, buildGraph } from "@/lib/schema";
import { agentVsOnlineCopy, agentVsOnlineSources, AGENT_VS_ONLINE_PATH, AGENT_VS_ONLINE_PUBLICATION_DATE } from "@/content/travelAgentVsOnline";
import heroImg from "@/assets/blog-hotel-front-desk.jpg";

export default function TravelAgentVsBookingOnline() {
  const { language, localPath } = useLanguage();
  const isEs = language === "es";
  const copy = agentVsOnlineCopy[language];
  const schema = buildGraph(
    {
      "@type": "BlogPosting",
      headline: copy.title,
      description: copy.description,
      author: AUTHOR,
      publisher: ORG_REF,
      datePublished: AGENT_VS_ONLINE_PUBLICATION_DATE,
      dateModified: AGENT_VS_ONLINE_PUBLICATION_DATE,
      inLanguage: isEs ? "es-PR" : "en",
      mainEntityOfPage: `${HOSTNAME}${localPath(AGENT_VS_ONLINE_PATH)}`,
      url: `${HOSTNAME}${localPath(AGENT_VS_ONLINE_PATH)}`,
      citation: agentVsOnlineSources.map((s) => s.url),
    },
    {
      "@type": "FAQPage",
      mainEntity: copy.faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  );

  return (
    <Layout>
      <SEOHead
        title={agentVsOnlineCopy.en.seoTitle}
        titleEs={agentVsOnlineCopy.es.seoTitle}
        description={agentVsOnlineCopy.en.description}
        descriptionEs={agentVsOnlineCopy.es.description}
        ogType="article"
        ogImage={`${HOSTNAME}/og/travel-agent-vs-booking-online.jpg`}
        emitHreflang
        schemaJson={schema}
      />
      <article className="bg-background pt-36 pb-20">
        <div className="container mx-auto max-w-3xl px-6">
          <Link to={localPath("/blog")} className="mb-8 flex items-center gap-2 text-sm text-gold underline">
            <ArrowLeft size={16} aria-hidden="true" />
            {isEs ? "Volver al blog" : "Back to blog"}
          </Link>
          <header className="mb-10">
            <p className="mb-4 text-xs font-body uppercase text-gold">{copy.eyebrow}</p>
            <h1 className="font-heading text-3xl leading-tight text-foreground md:text-5xl">{copy.title}</h1>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              <Link to={localPath("/about")} className="underline hover:text-gold">Daniel Santiago Díaz</Link>
              {isEs ? " · Agente de viaje · SJU Luxe Travel" : " · Travel agent · SJU Luxe Travel"}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              {isEs ? "Publicado: " : "Published: "}
              <time dateTime={AGENT_VS_ONLINE_PUBLICATION_DATE}>{copy.date}</time>
            </p>
          </header>
          <img src={heroImg} alt={copy.alt} className="mb-2 aspect-video w-full rounded-lg object-cover" />
          <p className="mb-10 text-xs text-muted-foreground">
            {isEs ? "Foto: Hyatt Regency Ludhiana, Wikimedia Commons (CC BY-SA 4.0)" : "Photo: Hyatt Regency Ludhiana, Wikimedia Commons (CC BY-SA 4.0)"}
          </p>
          <div className="space-y-6 text-base leading-relaxed text-muted-foreground">
            {copy.intro.map((text) => <p key={text}>{text}</p>)}
            {copy.sections.map((section) => (
              <section key={section.title} className="pt-5">
                <h2 className="mb-4 font-heading text-2xl text-foreground">{section.title}</h2>
                <div className="space-y-4">
                  {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
                </div>
                {section.list && (
                  <ul className="mt-4 list-disc space-y-2 pl-6">
                    {section.list.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
                {section.link && <Link to={localPath(section.link.path)} className="mt-4 inline-block text-gold underline">{section.link.label}</Link>}
              </section>
            ))}
            <section className="border-t border-border pt-8" aria-labelledby="agent-vs-online-faq">
              <h2 id="agent-vs-online-faq" className="mb-6 font-heading text-3xl text-foreground">{isEs ? "Preguntas frecuentes" : "Frequently asked questions"}</h2>
              {copy.faqs.map(({ question, answer }) => (
                <div key={question} className="mb-6">
                  <h3 className="mb-2 font-heading text-xl text-foreground">{question}</h3>
                  <p>{answer}</p>
                </div>
              ))}
            </section>
            <section className="border-y border-border py-8">
              <h2 className="mb-4 font-heading text-2xl text-foreground">{copy.ctaTitle}</h2>
              <p className="mb-6">{copy.cta}</p>
              <Button asChild variant="outline" className="rounded-full border-gold text-gold">
                <Link to={localPath("/contact")}>{copy.ctaLabel}</Link>
              </Button>
            </section>
            <section className="pt-6">
              <h2 className="mb-4 font-heading text-xl text-foreground">{isEs ? "Fuentes y referencias" : "Sources and references"}</h2>
              <ul className="space-y-3 text-sm">
                {agentVsOnlineSources.map((s) => <li key={s.name}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-gold underline">{s.name}</a></li>)}
              </ul>
            </section>
          </div>
        </div>
      </article>
    </Layout>
  );
}
