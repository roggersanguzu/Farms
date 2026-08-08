"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { api } from "@/lib/api";
import { BrandLoader } from "./brand-loader";
type Language = "en" | "fr" | "ar";
type Theme = "light" | "dark";
const dictionaries = {
  en: {
    farm: "Our Farm",
    products: "Products",
    pineapples: "Pineapples",
    animals: "Animals",
    honey: "Honey",
    gallery: "Gallery",
    about: "About",
    search: "Search products",
    wholesale: "Wholesale",
  },
  fr: {
    farm: "Notre ferme",
    products: "Produits",
    pineapples: "Ananas",
    animals: "Animaux",
    honey: "Miel",
    gallery: "Galerie",
    about: "À propos",
    search: "Rechercher des produits",
    wholesale: "Vente en gros",
  },
  ar: {
    farm: "مزرعتنا",
    products: "المنتجات",
    pineapples: "الأناناس",
    animals: "الحيوانات",
    honey: "العسل",
    gallery: "المعرض",
    about: "من نحن",
    search: "البحث عن المنتجات",
    wholesale: "الجملة",
  },
};
type ExperienceValue = {
  language: Language;
  theme: Theme;
  setLanguage: (language: Language) => void;
  toggleTheme: () => void;
  t: typeof dictionaries.en;
};
const C = createContext<ExperienceValue>({
  language: "en",
  theme: "light",
  setLanguage: () => undefined,
  toggleTheme: () => undefined,
  t: dictionaries.en,
});
export function ExperienceProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [language, setLanguageState] = useState<Language>("en");
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const savedLanguage = localStorage.getItem("yf_language");
    const savedTheme = localStorage.getItem("yf_theme");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (savedLanguage === "en" || savedLanguage === "fr" || savedLanguage === "ar") setLanguageState(savedLanguage);
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
    setMounted(true);
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
  }, [language, theme]);
  function setLanguage(value: Language) {
    setLanguageState(value);
    localStorage.setItem("yf_language", value);
  }
  function toggleTheme() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("yf_theme", next);
  }
  return (
    <C.Provider
      value={{
        language,
        theme,
        setLanguage,
        toggleTheme,
        t: dictionaries[language],
      }}
    >
      {children}
      {!mounted && <BrandLoader />}
      <TranslationRuntime language={language} />
    </C.Provider>
  );
}
export const useExperience = () => useContext(C);
const originals = new WeakMap<Text, string>();
const attributeOriginals = new WeakMap<Element, string>();
function TranslationRuntime({ language }: { language: Language }) {
  const pathname = usePathname();
  useEffect(() => {
    let cancelled = false;
    const timer = setTimeout(async () => {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const nodes: Text[] = [];
      let current: Node | null;
      while ((current = walker.nextNode())) {
        const node = current as Text;
        const parent = node.parentElement;
        const value = node.textContent?.replace(/\s+/g, " ").trim();
        if (!parent || !value || value.length < 2 || parent.closest("script,style,[data-native-i18n]") || /^[\d\W]+$/.test(value)) continue;
        if (!originals.has(node)) originals.set(node, value);
        nodes.push(node);
      }
      if (language === "en") {
        nodes.forEach((node) => { const value = originals.get(node); if (value) node.textContent = value; });
        document.querySelectorAll("[placeholder],[title],[aria-label]").forEach((element) => {
          const value = attributeOriginals.get(element);
          if (!value) return;
          const attribute = element.hasAttribute("placeholder") ? "placeholder" : element.hasAttribute("title") ? "title" : "aria-label";
          element.setAttribute(attribute, value);
        });
        return;
      }
      const attributes: { element: Element; name: string; value: string }[] = [];
      for (const element of document.querySelectorAll("[placeholder],[title],[aria-label]")) {
        const attribute = element.hasAttribute("placeholder") ? "placeholder" : element.hasAttribute("title") ? "title" : "aria-label";
        const value = element.getAttribute(attribute)?.trim();
        if (!value || value.length < 2) continue;
        if (!attributeOriginals.has(element)) attributeOriginals.set(element, value);
        attributes.push({ element, name: attribute, value: attributeOriginals.get(element) || value });
      }
      for (let start = 0; start < nodes.length && !cancelled; start += 20) {
        const batch = nodes.slice(start, start + 20);
        const texts = batch.map((node) => originals.get(node) || node.textContent || "");
        try {
          const result = await api<{ translations: string[] }>("/agent/translate", { method: "POST", body: JSON.stringify({ language, texts }) });
          if (cancelled) return;
          batch.forEach((node, index) => { node.textContent = result.translations[index] || texts[index]; });
        } catch { return; }
      }
      for (let start = 0; start < attributes.length && !cancelled; start += 20) {
        const batch = attributes.slice(start, start + 20);
        try {
          const result = await api<{ translations: string[] }>("/agent/translate", { method: "POST", body: JSON.stringify({ language, texts: batch.map((item) => item.value) }) });
          if (cancelled) return;
          batch.forEach((item, index) => item.element.setAttribute(item.name, result.translations[index] || item.value));
        } catch { return; }
      }
    }, 150);
    return () => { cancelled = true; clearTimeout(timer); };
  }, [language, pathname]);
  return null;
}
