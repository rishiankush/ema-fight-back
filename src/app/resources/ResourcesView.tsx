"use client";

import Image from "next/image";
import Link from "next/link";
import { BulletList } from "@/components/ui/BulletList";
import { CtaBanner } from "@/components/ui/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { resourceArticles } from "@/content/resourcesPage";
import { mailHref, phoneHref } from "@/content/site";
import { T } from "@/i18n/LanguageProvider";
import { useCopy } from "@/i18n/copy";

export function ResourcesView() {
  const resources = useCopy().resources;

  return (
    <>
      <PageHero
        eyebrow={resources.eyebrow}
        title={resources.title}
        description={resources.description}
        primary={{ href: "/book", label: <T k="program.requestWorkshop" /> }}
        secondary={{ href: phoneHref, label: resources.callNow }}
        image="/assets/programs/info-card.png"
      />

      <Section
        title="Street Safety Quiz"
        intro="A 10-question awareness program for girls and women — answer, check the sheet, and share your details if you’d like a workshop."
      >
        <Link
          href="/safety-quiz"
          className="inline-flex text-sm font-semibold uppercase tracking-[0.14em] text-red underline underline-offset-4"
        >
          Take the street safety quiz
        </Link>
      </Section>

      <Section title={resources.articlesTitle} intro={resources.articlesIntro}>
        <div className="grid gap-4 md:grid-cols-2">
          {resources.articles.map((item, index) => {
            const href = item.href ?? resourceArticles[index]?.href;
            return (
              <article key={item.title} className="border border-line bg-paper p-6">
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="mb-4 block overflow-hidden border border-line">
                    <Image
                      src={href}
                      alt={item.title}
                      width={900}
                      height={1200}
                      className="h-48 w-full object-cover object-top transition duration-300 hover:opacity-90"
                    />
                  </a>
                ) : null}
                <h2 className="font-display text-2xl uppercase">{item.title}</h2>
                <p className="mt-3 text-sm font-semibold text-orange">{item.intro}</p>
                <BulletList items={item.items} />
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex text-sm font-semibold uppercase tracking-[0.14em] text-red underline underline-offset-4"
                  >
                    {resources.viewGuide ?? "View full guide"}
                  </a>
                ) : null}
              </article>
            );
          })}
        </div>
      </Section>

      <Section dark title={resources.tipsTitle}>
        <BulletList
          light
          items={resources.tips.map((tip) => (
            <>
              <strong>{tip.title}.</strong> {tip.body}
            </>
          ))}
        />
      </Section>

      <Section title="Related programs">
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
          <li>
            <Link className="text-red underline underline-offset-4" href="/programs/kids">
              Child safety
            </Link>
          </li>
          <li>
            <Link className="text-red underline underline-offset-4" href="/programs/women">
              Women’s safety
            </Link>
          </li>
          <li>
            <Link className="text-red underline underline-offset-4" href="/programs/schools">
              School & college workshops
            </Link>
          </li>
          <li>
            <Link className="text-red underline underline-offset-4" href="/training-centres">
              Training centres
            </Link>
          </li>
        </ul>
      </Section>

      <Section title={resources.questionTitle} intro={resources.questionIntro}>
        <a className="text-sm font-semibold uppercase tracking-[0.14em] text-red" href={mailHref}>
          {resources.ask}
        </a>
      </Section>

      <CtaBanner
        title={resources.workshopTitle}
        body={resources.workshopBody}
        primary={{ href: "/book", labelKey: "program.requestWorkshop" }}
        secondary={{ href: "/contact", labelKey: "nav.contact" }}
      />
    </>
  );
}
