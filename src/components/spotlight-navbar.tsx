import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { animate } from "framer-motion";
import { cn } from "@/lib/utils";

export interface NavItem {
  label: string;
  href: string;
}

export interface SpotlightNavbarProps {
  items: NavItem[];
  className?: string;
  onItemClick?: (item: NavItem, index: number) => void;
  defaultActiveIndex?: number;
}

// Couleurs des lumières (thème clair). Pour une lumière bleue, mets par exemple rgba(37,99,235,...).
const COULEURS = {
  "--spotlight-color": "rgba(0,0,0,0.08)",
  "--ambience-color": "rgba(0,0,0,0.8)",
} as CSSProperties;

export function SpotlightNavbar({
  items,
  className,
  onItemClick,
  defaultActiveIndex = 0,
}: SpotlightNavbarProps) {
  const navRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex);
  const [hoverX, setHoverX] = useState<number | null>(null);

  // Position des deux lumières, mises à jour directement dans le style (sans re-rendu).
  const spotlightX = useRef(0);
  const ambienceX = useRef(0);

  // Centre de l'élément actif, dans le repère de la barre.
  const positionActive = useCallback((): number | null => {
    const nav = navRef.current;
    const actif = nav?.querySelector(`[data-index="${activeIndex}"]`);
    if (!nav || !actif) return null;
    const n = nav.getBoundingClientRect();
    const i = actif.getBoundingClientRect();
    return i.left - n.left + i.width / 2;
  }, [activeIndex]);

  // La lumière qui suit la souris ; elle revient sur l'élément actif quand la souris part.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return undefined;

    const surMouvement = (e: MouseEvent) => {
      const x = e.clientX - nav.getBoundingClientRect().left;
      setHoverX(x);
      spotlightX.current = x;
      nav.style.setProperty("--spotlight-x", `${x}px`);
    };

    const surSortie = () => {
      setHoverX(null);
      const cible = positionActive();
      if (cible === null) return;
      animate(spotlightX.current, cible, {
        type: "spring",
        stiffness: 200,
        damping: 20,
        onUpdate: (v) => {
          spotlightX.current = v;
          nav.style.setProperty("--spotlight-x", `${v}px`);
        },
      });
    };

    nav.addEventListener("mousemove", surMouvement);
    nav.addEventListener("mouseleave", surSortie);
    return () => {
      nav.removeEventListener("mousemove", surMouvement);
      nav.removeEventListener("mouseleave", surSortie);
    };
  }, [positionActive]);

  // La lumière de l'élément actif glisse vers le nouvel élément.
  useEffect(() => {
    const nav = navRef.current;
    const cible = positionActive();
    if (!nav || cible === null) return undefined;
    const anim = animate(ambienceX.current, cible, {
      type: "spring",
      stiffness: 200,
      damping: 20,
      onUpdate: (v) => {
        ambienceX.current = v;
        nav.style.setProperty("--ambience-x", `${v}px`);
      },
    });
    return () => anim.stop();
  }, [positionActive]);

  // Recale la lumière active si la fenêtre change de taille ou quand les polices finissent de charger.
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return undefined;
    const recaler = () => {
      const cible = positionActive();
      if (cible === null) return;
      ambienceX.current = cible;
      nav.style.setProperty("--ambience-x", `${cible}px`);
    };
    window.addEventListener("resize", recaler);
    void document.fonts?.ready.then(recaler);
    return () => window.removeEventListener("resize", recaler);
  }, [positionActive]);

  const surClic = (item: NavItem, index: number) => {
    setActiveIndex(index);
    // Un lien « #section » fait défiler vers l'élément qui a cet identifiant ; « # » remonte en haut.
    if (item.href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (item.href.startsWith("#")) {
      document.getElementById(item.href.slice(1))?.scrollIntoView({ behavior: "smooth" });
    }
    onItemClick?.(item, index);
  };

  return (
    <div className={cn("relative flex justify-center", className)}>
      <nav
        ref={navRef}
        style={COULEURS}
        className="relative h-11 overflow-hidden rounded-full border border-neutral-200 bg-neutral-50 shadow-sm"
      >
        <ul className="relative z-10 flex h-full items-center gap-0 px-2">
          {items.map((item, idx) => (
            <li key={`${item.href}-${idx}`} className="relative flex h-full items-center justify-center">
              <a
                href={item.href}
                data-index={idx}
                aria-current={activeIndex === idx ? "page" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  surClic(item, idx);
                }}
                className={cn(
                  "rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400",
                  activeIndex === idx ? "text-black" : "text-neutral-500 hover:text-black",
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* 1. La lumière qui suit la souris */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 z-[1] h-full w-full transition-opacity duration-300"
          style={{
            opacity: hoverX !== null ? 1 : 0,
            background:
              "radial-gradient(120px circle at var(--spotlight-x) 100%, var(--spotlight-color) 0%, transparent 50%)",
          }}
        />

        {/* 2. La lumière de l'élément actif */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 z-[2] h-[2px] w-full"
          style={{
            background:
              "radial-gradient(60px circle at var(--ambience-x) 0%, var(--ambience-color) 0%, transparent 100%)",
          }}
        />
      </nav>
    </div>
  );
}