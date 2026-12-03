"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import { getProjects, getSiteText } from "@/content/site";

type Category = "produtos" | "sites";

function isCategory(value: string | null): value is Category {
  return value === "produtos" || value === "sites";
}

export function ProjetosClient() {
  const { lang } = useLanguage();
  const text = getSiteText(lang);
  const projects = getProjects(lang);
  const router = useRouter();
  const searchParams = useSearchParams();
  const category: Category = isCategory(searchParams.get("aba")) ? (searchParams.get("aba") as Category) : "produtos";
  const setCategory = (next: Category) => router.replace(`/projetos?aba=${next}`, { scroll: false });
  const filteredProjects = projects.filter((project) => project.category === category);

  return (
    <>
      <section className="px-5 pt-[170px] pb-10 text-center content:px-12 content:pt-[180px]">
        <h1 className="m-0 mb-8 font-display text-3xl font-bold text-text content:text-5xl">
          {text.projetos.heading.title} <span className="text-primary">{text.projetos.heading.highlight}</span>
        </h1>

        <div className="inline-flex items-center gap-0.5 rounded-full border border-border bg-surface-alt p-1 font-mono text-sm content:text-base">
          <button
            type="button"
            onClick={() => setCategory("produtos")}
            className={`rounded-full px-4 py-2 transition-colors ${
              category === "produtos" ? "bg-primary text-text-oninverted" : "bg-transparent text-text-mutedalt"
            }`}
          >
            {text.projetos.tabs.produtos}
          </button>
          <button
            type="button"
            onClick={() => setCategory("sites")}
            className={`rounded-full px-4 py-2 transition-colors ${
              category === "sites" ? "bg-primary text-text-oninverted" : "bg-transparent text-text-mutedalt"
            }`}
          >
            {text.projetos.tabs.sites}
          </button>
        </div>
      </section>

      <section className="mx-auto flex max-w-[1200px] flex-col gap-[60px] px-5 pb-20 content:gap-[100px] content:px-12 content:pb-[110px]">
        {filteredProjects.map((project, i) => (
          <Reveal key={project.slug}>
            <ProjectCard
              variant="row"
              reverse={i % 2 === 1}
              slug={project.slug}
              href={`/projetos/${project.slug}?aba=${category}`}
              icon={project.icon}
              name={project.name}
              title={project.title}
              description={project.description}
              image={project.image}
              showRequestAccess={project.requestAccess}
              viewMoreLabel={text.common.viewMore}
              requestAccessLabel={project.requestAccessLabel ?? text.projetoDetalhe.requestAccess}
              requestAccessHref={project.requestAccessHref}
              requestAccessPassword={project.requestAccessPassword}
              requestAccessDownload={project.requestAccessDownload}
              passwordGateTexts={text.projetoDetalhe.passwordGate}
            />
          </Reveal>
        ))}
      </section>
    </>
  );
}
