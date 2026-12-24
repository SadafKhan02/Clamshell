"use client";

import { useEffect, useRef, useState } from "react";

interface ManufacturingProductLink {
  id: string;
  name: string;
}

export function ManufacturingProductNav({
  products,
}: {
  products: ManufacturingProductLink[];
}) {
  const [activeId, setActiveId] = useState(products[0]?.id ?? "");
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = products
      .map((product) => document.getElementById(product.id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top);
        const activeSection = visibleSections[0]?.target;
        if (activeSection instanceof HTMLElement) setActiveId(activeSection.id);
      },
      { rootMargin: "-165px 0px -65% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [products]);

  useEffect(() => {
    const activeLink = navRef.current?.querySelector<HTMLAnchorElement>(
      `[href="#${activeId}"]`,
    );
    activeLink?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [activeId]);

  return (
    <nav
      ref={navRef}
      aria-label="Manufacturing product navigation"
      className="sticky top-20 z-30 border-b border-[#E3D7C8] bg-white/95 shadow-[0_8px_24px_rgba(51,30,17,0.06)] backdrop-blur"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ul className="-mx-4 flex snap-x snap-mandatory gap-1 overflow-x-auto px-4 py-3 [scrollbar-width:thin] sm:mx-0 sm:px-0">
          {products.map((product) => (
            <li key={product.id} className="shrink-0 snap-start">
              <a
                href={`#${product.id}`}
                aria-current={activeId === product.id ? "location" : undefined}
                onClick={() => setActiveId(product.id)}
                className={`inline-flex min-h-10 items-center rounded-full px-4 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B4F] ${
                  activeId === product.id
                    ? "bg-[#4A2D1A] text-white"
                    : "text-[#6E635D] hover:bg-[#F6F1EC] hover:text-[#4A2D1A]"
                }`}
              >
                {product.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
