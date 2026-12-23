"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Globe2, UserRound } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { readIntakeContext } from "../lib/intake-context";

type MenuId = "program" | "support" | "updates";
type Item = { title: string; href: string };
type Props = {
  locale: "en" | "ta";
  navigationLabel: string;
  labels: {
    home: string; program: string; support: string; updates: string;
    contact: string; apply: string; account: string; language: string;
    news: string; events: string; faq: string;
  };
  program: Item[];
  support: Item[];
};

function LanguageLink({ locale, label, onNavigate }: { locale: Props["locale"]; label: string; onNavigate?: React.MouseEventHandler<HTMLAnchorElement> }) {
  const pathname = usePathname();
  const search = useSearchParams();
  const target = locale === "en" ? "ta" : "en";
  const path = pathname.replace(/^\/(?:en|ta)(?=\/|$)/, `/${target}`);
  const one = (key: string) => {
    const values = search.getAll(key);
    return values.length === 1 ? values[0] : undefined;
  };
  const context = readIntakeContext({ organization: one("organization"), cycle: one("cycle") });
  const query = new URLSearchParams();
  if (context.organization) query.set("organization", context.organization);
  if (context.cycle) query.set("cycle", context.cycle);
  // Keep a regular link so the existing unsaved-edit navigation guards can cancel it.
  const href = path + (query.size ? `?${query}` : "");
  // Permissions Policy is attached to the document, so the finder needs a document navigation.
  if (/^\/(?:en|ta)\/resources\/?$/.test(path)) return <a className="site-language" href={href} lang={target} onClick={onNavigate}><Globe2 aria-hidden size={16}/>{label}</a>;
  return <Link className="site-language" href={href} lang={target} onClick={onNavigate}><Globe2 aria-hidden size={16}/>{label}</Link>;
}

export function PublicNavigation({ locale, navigationLabel, labels, program, support }: Props) {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const lastPointerType = useRef<string | null>(null);
  const updates: Item[] = [
    { title: labels.news, href: "/" + locale + "/content/news" },
    { title: labels.events, href: "/" + locale + "/content/event" },
    { title: labels.faq, href: "/" + locale + "/content/faq" },
  ];

  function menu(id: MenuId, title: string, items: Item[]) {
    const expanded = openMenu === id;
    return <div
      className="site-nav-group"
      key={id}
      onMouseEnter={() => {
        if (lastPointerType.current !== "touch") setOpenMenu(id);
      }}
      onMouseLeave={() => setOpenMenu(null)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpenMenu(null);
          (event.currentTarget.querySelector("button") as HTMLButtonElement | null)?.focus();
        }
      }}
    >
      <button
        id={"nav-trigger-" + id}
        type="button"
        className="site-nav-trigger"
        aria-expanded={expanded}
        aria-controls={"nav-panel-" + id}
        onPointerDown={(event) => { lastPointerType.current = event.pointerType; }}
        onTouchStart={() => { lastPointerType.current = "touch"; }}
        onClick={(event) => {
          if (event.detail === 0 || lastPointerType.current === "touch") {
            setOpenMenu((current) => current === id ? null : id);
          } else {
            setOpenMenu(id);
          }
          lastPointerType.current = null;
        }}
      >{title}</button>
      <div
        id={"nav-panel-" + id}
        className="site-nav-panel"
        aria-labelledby={"nav-trigger-" + id}
        hidden={!expanded}
      >
        {items.map((item) => /^\/(?:en|ta)\/resources(?:[?#]|$)/.test(item.href)
          ? <a key={item.href} href={item.href} onClick={() => setOpenMenu(null)}>{item.title}</a>
          : <Link key={item.href} href={item.href} onClick={() => setOpenMenu(null)}>{item.title}</Link>)}
      </div>
    </div>;
  }

  return <>
  <nav className="site-nav site-desktop-nav" aria-label={navigationLabel}>
    <Link href={"/" + locale} aria-current={pathname === "/" + locale ? "page" : undefined}>{labels.home}</Link>
    {menu("program", labels.program, program)}
    {menu("support", labels.support, support)}
    {menu("updates", labels.updates, updates)}
    <Link href={"/" + locale + "/pages/contact"}>{labels.contact}</Link>
    <Link href={"/" + locale + "/pages/apply"}>{labels.apply}</Link>
    <Link className="site-account" href={"/" + locale + "/account"}><UserRound size={17} aria-hidden/>{labels.account}</Link>
    <Suspense fallback={<span className="site-language">{labels.language}</span>}>
      <LanguageLink locale={locale} label={labels.language} />
    </Suspense>
  </nav>
  <MobileNavigation key={pathname} locale={locale} navigationLabel={navigationLabel} labels={labels} program={program} support={support} updates={updates} />
  </>;
}

function MobileNavigation({ locale, navigationLabel, labels, program, support, updates }: Props & { updates: Item[] }) {
  const [open, setOpen] = useState(false);
  // Close and release the modal if the viewport changes to the desktop layout.
  useEffect(() => {
    function onResize() { if (window.innerWidth > 1000) setOpen(false); }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const closeAfterNavigation: React.MouseEventHandler<HTMLAnchorElement> = (event) => {
    if (!event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) setOpen(false);
  };
  const item = ({ title, href }: Item) => /^\/(?:en|ta)\/resources(?:[?#]|$)/.test(href)
    ? <a key={href} href={href} onClick={closeAfterNavigation}>{title}</a>
    : <Link key={href} href={href} onClick={closeAfterNavigation}>{title}</Link>;
  const group = (title: string, items: Item[]) => <details className="site-drawer-group" key={title}>
    <summary>{title}</summary>
    <div className="site-drawer-submenu">{items.map(item)}</div>
  </details>;

  return <div className="site-mobile-navigation">
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger className="site-menu-button"><span aria-hidden="true" className="site-menu-icon">☰</span>{locale === "ta" ? "பட்டி" : "Menu"}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="site-drawer-backdrop" />
        <Dialog.Popup className="site-drawer">
          <div className="site-drawer-heading">
            <Dialog.Title>{navigationLabel}</Dialog.Title>
            <Dialog.Close className="site-drawer-close" aria-label={locale === "ta" ? "பட்டியை மூடு" : "Close menu"}>×</Dialog.Close>
          </div>
          <nav className="site-drawer-nav" aria-label={navigationLabel}>
            {item({ title: labels.home, href: "/" + locale })}
            {group(labels.program, program)}
            {group(labels.support, support)}
            {group(labels.updates, updates)}
            {item({ title: labels.contact, href: "/" + locale + "/pages/contact" })}
            {item({ title: labels.apply, href: "/" + locale + "/pages/apply" })}
            <div className="site-drawer-actions">
              <Link href={"/" + locale + "/account"} onClick={closeAfterNavigation}>{labels.account}</Link>
              <Suspense fallback={<span>{labels.language}</span>}>
                <LanguageLink locale={locale} label={labels.language} onNavigate={closeAfterNavigation} />
              </Suspense>
            </div>
          </nav>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  </div>;
}
