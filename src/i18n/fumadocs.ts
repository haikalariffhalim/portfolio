import { defineI18n } from "fumadocs-core/i18n";
import { i18nProvider, uiTranslations } from "fumadocs-ui/i18n";
import { defaultLocale, type Locale, localeConfig, locales } from "./locales";

/**
 * The languages for Fumadocs: content files and its UI.
 *
 * A translated post sits next to the original as `<slug>.<locale>.mdx`. A
 * language lists only the posts written in it (`fallbackLanguage: null`), so
 * no page shows another language's text under its URL.
 */
export const contentI18n = defineI18n({
  defaultLanguage: defaultLocale,
  languages: locales,
  hideLocale: "default-locale",
  parser: "dot",
  fallbackLanguage: null,
});

/** Labels of the Fumadocs UI this site renders. A language left out reads English. */
const translations = contentI18n
  .translations()
  .extend(uiTranslations())
  .add({
    en: { displayName: localeConfig.en.label },
  });

/** The `i18n` prop of the Fumadocs `RootProvider`. */
export function fumadocsI18n(locale: Locale) {
  return i18nProvider(translations, locale);
}
