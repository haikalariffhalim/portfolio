"use client";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { cn } from "cn";
import {
  ChevronDownIcon,
  ListIcon,
  Share2Icon,
  TextAlignStartIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { TOCScrollArea, useTOCItems } from "@/components/toc";
import { TOCItem, TOCItems } from "@/components/toc/default";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

/** Shares the current post, or copies its link where sharing is not available. */
function useShare() {
  const t = useTranslations("blog");

  return async function onShare() {
    const data = { title: document.title, url: location.href };
    if (navigator.share && navigator.canShare?.(data)) {
      try {
        await navigator.share(data);
      } catch {
        // dismissed
      }
      return;
    }
    await navigator.clipboard.writeText(location.href);
    toast.add({ title: t("copied"), type: "success" });
  };
}

/**
 * The table of contents of a post on desktop: a sticky column on the side of
 * the article, with the share button under it. Lines up with the top of the
 * article, and stays in view while the article scrolls.
 */
export function BlogTOC() {
  const t = useTranslations("blog");
  const items = useTOCItems();
  const onShare = useShare();

  return (
    <aside className="hidden xl:col-start-3 xl:block">
      <div className="sticky top-20 flex max-h-[calc(100vh-6rem)] max-w-[min(18rem,100%)] flex-col gap-2 ps-8 pe-4 pt-12 sm:pt-16">
        {items.length > 0 ? (
          <>
            <h2 className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
              <TextAlignStartIcon aria-hidden="true" className="size-4" />
              {t("toc")}
            </h2>
            <TOCScrollArea className="min-h-0 pe-1">
              <TOCItems>
                {items.map((item) => (
                  <TOCItem key={item.url} item={item} />
                ))}
              </TOCItems>
            </TOCScrollArea>
          </>
        ) : null}
        <Button
          variant="ghost"
          size="sm"
          className="w-fit text-muted-foreground"
          onClick={onShare}
        >
          <Share2Icon data-icon="inline-start" />
          {t("share")}
        </Button>
      </div>
    </aside>
  );
}

/**
 * The table of contents of a post on mobile and tablet: a bar that sticks
 * under the header, opening the list when tapped.
 */
export function BlogTOCBar() {
  const t = useTranslations("blog");
  const items = useTOCItems();
  const onShare = useShare();
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-14 z-20 w-full border-b bg-background/85 backdrop-blur-md xl:hidden">
      <Collapsible open={open} onOpenChange={setOpen}>
        <div className="flex flex-row gap-1 px-4 py-1">
          {items.length > 0 ? (
            <CollapsibleTrigger
              render={
                <Button
                  variant="ghost"
                  size="lg"
                  className="min-w-0 flex-1 justify-start"
                />
              }
            >
              <ListIcon data-icon="inline-start" />
              <span className="truncate">{t("toc")}</span>
              <ChevronDownIcon
                data-icon="inline-end"
                className={cn("transition-transform", open && "rotate-180")}
              />
            </CollapsibleTrigger>
          ) : null}
          <Button
            variant="ghost"
            size="lg"
            className="ms-auto text-muted-foreground"
            onClick={onShare}
          >
            <Share2Icon data-icon="inline-start" />
            {t("share")}
          </Button>
        </div>
        <CollapsibleContent>
          <TOCScrollArea className="max-h-[min(600px,calc(100vh-10rem))] px-4">
            <TOCItems>
              {items.map((item) => (
                <TOCItem
                  key={item.url}
                  item={item}
                  onClick={() => setOpen(false)}
                />
              ))}
            </TOCItems>
          </TOCScrollArea>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
