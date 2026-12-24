"use client";

import { GitHubIcon } from "@/components/icons";
import { ProjectLogo } from "@/components/project-logo";
import { SpotlightCard } from "@/components/spotlight-card";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { projectThumbnails } from "@/lib/media";
import type { Project } from "@/lib/projects";
import { ArrowUpRightIcon, CheckIcon, ChevronDownIcon } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState, type ReactNode } from "react";

function ExternalLink({
  href,
  label,
  variant = "ghost",
  children,
}: {
  href: string;
  label: string;
  variant?: "ghost" | "outline";
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className={buttonVariants({ variant, size: "lg" })}
    >
      {children}
    </a>
  );
}

function ProjectStatus({ project }: { project: Project }) {
  const t = useTranslations("project.status");
  if (!project.status) return null;
  return (
    <Badge variant="outline" className="font-normal">
      {t(project.status)}
    </Badge>
  );
}

/**
 * The project's own image, or the thumbnail of its YouTube video. If an image
 * fails to load, it moves to the next candidate, then to the project logo.
 */
function ProjectThumbnail({ project }: { project: Project }) {
  const t = useTranslations("project");
  const sources = projectThumbnails(project);
  const [attempt, setAttempt] = useState(0);
  const src = attempt < sources.length ? sources[attempt] : undefined;
  const { live } = project.links;

  const media = src ? (
    <Image
      src={src}
      alt=""
      fill
      unoptimized={src.startsWith("http")}
      sizes="(min-width: 1280px) 960px, 100vw"
      className="object-cover transition-transform duration-500 group-hover/card:scale-[1.03]"
      onError={() => setAttempt((count) => count + 1)}
    />
  ) : (
    <span
      aria-hidden="true"
      className="flex size-full items-center justify-center"
    >
      <ProjectLogo project={project} className="size-14" />
    </span>
  );

  if (!live) {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        {media}
      </div>
    );
  }

  return (
    <a
      href={live}
      target="_blank"
      rel="noreferrer"
      aria-label={t("liveFor", { name: project.name })}
      className="relative block aspect-video w-full overflow-hidden bg-muted focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
    >
      {media}
    </a>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  const t = useTranslations("project");
  const { live, repository } = project.links;

  return (
    <>
      {project.highlights.length > 0 ? (
        <ul className="flex flex-col gap-2 text-sm">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-2.5">
              <CheckIcon
                aria-hidden="true"
                className="mt-0.5 size-4 shrink-0 text-brand"
              />
              <span className="text-pretty">{highlight}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {project.stack.length > 0 ? (
        <ul className="flex flex-wrap gap-1.5" aria-label={t("stack")}>
          {project.stack.map((item) => (
            <li key={item}>
              <Badge variant="secondary" className="font-normal">
                {item}
              </Badge>
            </li>
          ))}
        </ul>
      ) : null}
      {live || repository ? (
        <div className="flex flex-wrap gap-1.5">
          {live ? (
            <ExternalLink
              href={live}
              label={t("liveFor", { name: project.name })}
              variant="outline"
            >
              {t("live")}
              <ArrowUpRightIcon data-icon="inline-end" />
            </ExternalLink>
          ) : null}
          {repository ? (
            <ExternalLink
              href={repository}
              label={t("sourceFor", { name: project.name })}
            >
              <GitHubIcon data-icon="inline-start" />
              {t("source")}
            </ExternalLink>
          ) : null}
        </div>
      ) : null}
    </>
  );
}

function ProjectShowcaseCard({ project }: { project: Project }) {
  const t = useTranslations("project");
  const { live, repository } = project.links;
  const hasDetails =
    project.highlights.length > 0 ||
    project.stack.length > 0 ||
    Boolean(live || repository);

  return (
    <SpotlightCard>
      <Card className="h-full gap-0 overflow-hidden p-0">
        <ProjectThumbnail project={project} />
        <CardHeader className="gap-2.5 px-(--card-spacing) py-(--card-spacing)">
          <div className="flex items-center gap-3">
            <ProjectLogo project={project} className="size-9" />
            <div className="flex min-w-0 flex-col gap-0.5">
              <CardTitle className="flex flex-wrap items-center gap-2 text-[0.9375rem] font-semibold">
                {project.name}
                <ProjectStatus project={project} />
              </CardTitle>
              {project.featured ? (
                <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-brand"
                  />
                  {t("featured")}
                </span>
              ) : null}
            </div>
          </div>
          <CardDescription className="text-sm/relaxed text-pretty">
            {project.description}
          </CardDescription>
        </CardHeader>
        {hasDetails ? (
          <CardFooter className="mt-auto flex-col items-stretch p-0">
            <Collapsible className="w-full">
              <CollapsibleTrigger
                render={
                  <Button
                    variant="ghost"
                    size="lg"
                    className="h-auto w-full justify-between rounded-none border-t px-(--card-spacing) py-3 text-sm font-normal"
                  />
                }
              >
                {t("details")}
                <ChevronDownIcon
                  data-icon="inline-end"
                  className="transition-transform group-aria-expanded/button:rotate-180"
                />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="flex flex-col gap-4 border-t px-(--card-spacing) py-4">
                  <ProjectDetails project={project} />
                </div>
              </CollapsibleContent>
            </Collapsible>
          </CardFooter>
        ) : null}
      </Card>
    </SpotlightCard>
  );
}

/**
 * Projects as cards with a thumbnail from the project image or its YouTube
 * video. The "More details" button drops down the highlights, stack, and links.
 */
export function ProjectShowcase({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid grid-cols-1 gap-4">
      {projects.map((project) => (
        <li key={project.slug} className="min-w-0">
          <ProjectShowcaseCard project={project} />
        </li>
      ))}
    </ul>
  );
}
