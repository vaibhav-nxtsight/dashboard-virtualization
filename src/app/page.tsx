"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  Check,
  ChevronDown,
  CircleHelp,
  Database,
  ExternalLink,
  Filter,
  Globe2,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  Moon,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  comparisonFields,
  marketEstimates,
  products,
  sourcesForClaim,
  type Claim,
  type MarketRegion,
  type Product,
} from "@/data/catalog";
import { filterCatalog, type CatalogSegment } from "@/lib/catalog";
import type { SectionId } from "@/lib/sections";

const sections = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "catalog", label: "Product catalog", icon: Boxes },
  { id: "sources", label: "Primary sources", icon: Database },
  { id: "comparison", label: "Compare platforms", icon: SlidersHorizontal },
  { id: "india", label: "India landscape", icon: Globe2 },
  { id: "market", label: "Market signals", icon: BarChart3 },
];

const primarySources = products
  .flatMap((product) =>
    product.sources.map((source) => ({
      ...source,
      vendor: product.vendor,
      productName: product.product,
    })),
  )
  .filter((source, index, sources) =>
    sources.findIndex((candidate) => candidate.id === source.id) === index,
  );

function SourceLinks({ product, claim }: { product: Product; claim: Claim }) {
  const sources = sourcesForClaim(product, claim);
  if (!sources.length) return null;

  return (
    <span className="source-list">
      {sources.map((source) => (
        <a
          href={source.url}
          key={source.id}
          target="_blank"
          rel="noreferrer noopener"
          className="source-link"
          aria-label={`${source.label}, opens in a new tab; last verified ${source.lastVerified}`}
          title={`${source.label} · Last verified ${source.lastVerified}`}
        >
          Source · {new Intl.DateTimeFormat("en", {
            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone: "UTC",
          }).format(new Date(`${source.lastVerified}T00:00:00Z`))} <ExternalLink size={11} aria-hidden="true" />
        </a>
      ))}
    </span>
  );
}

function ClaimText({ product, claim }: { product: Product; claim: Claim }) {
  const sources = sourcesForClaim(product, claim);

  return (
    <div className="claim-copy">
      <span>{claim.text}</span>
      {sources.length > 0 && <SourceLinks product={product} claim={claim} />}
      {claim.status === "unverified" && <span className="claim-status">Unverified</span>}
    </div>
  );
}

function StatusPill({ status }: { status: Claim["status"] }) {
  return (
    <span className={`status-pill ${status}`}>
      <span className="status-dot" />
      {status === "verified" ? "Source checked" : "Unverified"}
    </span>
  );
}

export default function Home({ activeSection = "overview" }: { activeSection?: SectionId }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [segment, setSegment] = useState<CatalogSegment>("All");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectionReady, setSelectionReady] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [marketRegion, setMarketRegion] = useState<MarketRegion>("Global");
  const [selectedMarketProvider, setSelectedMarketProvider] = useState("vmware-vcf");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const sidebarRef = useRef<HTMLElement>(null);
  const mobileMenuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("virtualization-theme");
    if (savedTheme === "light" || savedTheme === "dark") setTheme(savedTheme);
  }, []);

  useEffect(() => {
    const savedIds = window.sessionStorage.getItem("virtualization-comparison") ?? "";
    setSelectedIds(
      savedIds
        .split(",")
        .filter((id) => products.some((product) => product.id === id)),
    );
    setSelectionReady(true);
  }, []);

  useEffect(() => {
    if (selectionReady) {
      window.sessionStorage.setItem("virtualization-comparison", selectedIds.join(","));
    }
  }, [selectedIds, selectionReady]);

  useEffect(() => {
    if (!mobileNavOpen) return;
    sidebarRef.current?.querySelector<HTMLButtonElement>(".sidebar-close")?.focus();
    document.body.style.overflow = "hidden";

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileNavOpen(false);
        mobileMenuRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileNavOpen]);

  const visibleProducts = useMemo(
    () => filterCatalog(products, query, segment),
    [query, segment],
  );
  const selectedProducts = products.filter((product) => selectedIds.includes(product.id));
  const sourceCount = primarySources.length;
  const activeSectionLabel = sections.find((section) => section.id === activeSection)?.label ?? "Overview";
  const marketEstimate = marketEstimates.find((estimate) => estimate.region === marketRegion);
  const marketRows = [
    ...products.map((product) => ({
      id: product.id,
      label: product.vendor,
      accent: product.accent,
      share: marketEstimate?.shares[product.id] ?? 0,
    })),
    { id: "other", label: "Other", accent: "#a1aaa3", share: marketEstimate?.shares.other ?? 0 },
  ].sort((a, b) => b.share - a.share);
  const selectedMarketRow = marketRows.find((row) => row.id === selectedMarketProvider) ?? marketRows[0];
  const donutCircumference = 2 * Math.PI * 43;
  let donutOffset = 0;

  function changeTheme(nextTheme: "light" | "dark") {
    setTheme(nextTheme);
    window.localStorage.setItem("virtualization-theme", nextTheme);
  }

  function toggleSelection(id: string) {
    setSelectedIds((current) =>
      current.includes(id) ? current.filter((selectedId) => selectedId !== id) : [...current, id],
    );
  }

  function navigateTo(id: string) {
    setMobileNavOpen(false);
    router.push(id === "overview" ? "/" : `/${id}`);
  }

  function containSidebarFocus(event: React.KeyboardEvent<HTMLElement>) {
    if (!mobileNavOpen || event.key !== "Tab") return;
    const focusable = sidebarRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (!focusable?.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  return (
    <main className={`app-shell ${sidebarCollapsed ? "sidebar-collapsed" : ""}`} data-theme={theme}>
      <a className="skip-link" href="#content-start">Skip to main content</a>
      <aside
        id="dashboard-sidebar"
        aria-label="Dashboard navigation"
        aria-modal={mobileNavOpen ? true : undefined}
        className={`sidebar ${mobileNavOpen ? "sidebar-open" : ""}`}
        onKeyDown={containSidebarFocus}
        role={mobileNavOpen ? "dialog" : "complementary"}
        ref={sidebarRef}
      >
        <div className="sidebar-header">
          <Link className="brand" href="/">
            <span className="brand-symbol"><Boxes size={20} strokeWidth={2.2} /></span>
            <span className="brand-name">FIELDNOTE<span>INTELLIGENCE</span></span>
          </Link>
          <button type="button" className="sidebar-close" aria-label="Close navigation" onClick={() => { setMobileNavOpen(false); mobileMenuRef.current?.focus(); }}>
            <X size={18} />
          </button>
        </div>

        <div className="workspace-switcher">
          <span className="workspace-avatar">V</span>
          <span className="workspace-copy"><strong>Virtualization</strong><small>Research workspace</small></span>
        </div>

        <p className="nav-caption">WORKSPACE</p>
        <nav className="side-nav" aria-label="Dashboard sections">
          {sections.map(({ id, label, icon: Icon }) => (
            <Link
              className={`nav-item ${activeSection === id ? "active" : ""}`}
              aria-current={activeSection === id ? "location" : undefined}
              href={id === "overview" ? "/" : `/${id}`}
              key={id}
              onClick={() => setMobileNavOpen(false)}
            >
              <Icon size={17} strokeWidth={1.8} />
              <span>{label}</span>
              {id === "catalog" && <span className="nav-count">{products.length}</span>}
            </Link>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-tip">
            <span className="tip-icon"><CircleHelp size={16} /></span>
            <div><strong>Evidence first</strong><p>Claims link to vendor sources. Unverified data stays unfilled.</p></div>
          </div>
          <div className="profile">
            <span className="profile-avatar">RI</span>
            <span className="profile-copy"><strong>Research desk</strong><small>Market intelligence</small></span>
            <span className="online-dot" />
          </div>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div className="topbar-leading">
            <button type="button" className="sidebar-toggle" aria-label={sidebarCollapsed ? "Show sidebar" : "Hide sidebar"} aria-expanded={!sidebarCollapsed} aria-controls="dashboard-sidebar" title={sidebarCollapsed ? "Show sidebar" : "Hide sidebar"} onClick={() => setSidebarCollapsed((collapsed) => !collapsed)}>
              {sidebarCollapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            </button>
            <button
              type="button"
              ref={mobileMenuRef}
              className="mobile-menu"
              aria-label={mobileNavOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={mobileNavOpen}
              aria-controls="dashboard-sidebar"
              onClick={() => setMobileNavOpen((open) => !open)}
            >
              {mobileNavOpen ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
            </button>
            <div className="breadcrumbs"><span>Research</span><span className="crumb-slash">/</span><strong>{activeSectionLabel}</strong></div>
          </div>
          <div className="topbar-right">
            <span className="review-date"><span className="review-dot" /> SOURCES REVIEWED · 27 NOV 2026</span>
            <div className="theme-switch" role="group" aria-label="Choose color theme">
              <button type="button" className={theme === "light" ? "selected" : ""} aria-pressed={theme === "light"} onClick={() => changeTheme("light")}><Sun size={13} /><span>Light</span></button>
              <button type="button" className={theme === "dark" ? "selected" : ""} aria-pressed={theme === "dark"} onClick={() => changeTheme("dark")}><Moon size={13} /><span>Dark</span></button>
            </div>
            <button className="topbar-help" type="button" onClick={() => navigateTo("market")} aria-label="Read data limitations">
              <CircleHelp size={17} />
            </button>
          </div>
        </header>

        <div className="content" id="content-start" tabIndex={-1}>
          {activeSection === "overview" && (
            <>
          <section className="hero-section" id="overview" tabIndex={-1}>
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-mark" /> INFRASTRUCTURE · MARKET INTELLIGENCE</div>
              <h1>Virtualization,<br /><span>without the guesswork.</span></h1>
              <p>A source-backed view of the platforms shaping infrastructure decisions. Facts are cited; gaps stay visible.</p>
              <div className="hero-actions">
                <button className="button-primary" type="button" onClick={() => navigateTo("catalog")}>
                  Explore the catalog <ArrowUpRight size={16} />
                </button>
                <span className="hero-updated"><span className="tiny-check"><Check size={11} /></span> Updated 27 Nov 2026</span>
              </div>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="orbit orbit-one" /><div className="orbit orbit-two" />
              <div className="hero-core"><Boxes size={39} strokeWidth={1.4} /></div>
              <span className="orbit-dot dot-one" /><span className="orbit-dot dot-two" /><span className="orbit-dot dot-three" />
              <span className="art-label label-one">COMPUTE</span><span className="art-label label-two">CLOUD</span><span className="art-label label-three">DATA</span>
            </div>
          </section>

          <section className="stat-grid" aria-label="Dataset coverage">
            <Link className="stat-card stat-card-link" href="/catalog" aria-label="View tracked virtualization providers">
              <div className="stat-top"><span>PROVIDERS TRACKED</span><span className="stat-icon blue"><Boxes size={17} /></span></div>
              <div className="stat-value">{products.length}<span className="stat-unit">providers</span></div>
              <div className="stat-foot"><span className="stat-foot-dot blue-dot" />Global platform catalog</div>
            </Link>
            <Link className="stat-card stat-card-link" href="/sources" aria-label="View primary vendor sources">
              <div className="stat-top"><span>PRIMARY SOURCES</span><span className="stat-icon green"><Check size={17} /></span></div>
              <div className="stat-value">{sourceCount}<span className="stat-unit">pages</span></div>
              <div className="stat-foot"><span className="stat-foot-dot green-dot" />Vendor documentation reviewed</div>
            </Link>
            <Link className="stat-card stat-card-alert stat-card-link" href="/market" aria-label="View regional market-share charts">
              <div className="stat-top"><span>MARKET SHARE</span><span className="stat-icon amber"><BarChart3 size={17} /></span></div>
              <div className="stat-value">Demo<span className="stat-unit">estimates</span></div>
              <div className="stat-foot"><span className="stat-foot-dot amber-dot" />Illustrative only · not sourced</div>
            </Link>
          </section>
            </>
          )}

          {activeSection === "catalog" && (
          <section className="catalog-section section-block" id="catalog" tabIndex={-1}>
            <div className="section-heading">
              <div><div className="eyebrow section-eyebrow">01 / PRODUCT LANDSCAPE</div><h2>Platform catalog</h2><p>Compare the documented capabilities. Every verified field links back to a primary source.</p></div>
              <div className="catalog-count" aria-live="polite"><span>{visibleProducts.length.toString().padStart(2, "0")}</span> / {products.length} PRODUCTS</div>
            </div>
            <div className="catalog-toolbar">
              <div className="search-box">
                <Search size={17} aria-hidden="true" />
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search vendors, products, capabilities…" aria-label="Search products" />
                {query && <button type="button" className="clear-search" onClick={() => setQuery("")} aria-label="Clear search"><X size={14} /></button>}
              </div>
              <label className="filter-select">
                <Filter size={15} aria-hidden="true" />
                <select value={segment} onChange={(event) => setSegment(event.target.value as CatalogSegment)} aria-label="Filter by platform type">
                  <option value="All">All platform types</option>
                  <option value="Hypervisor">Hypervisor</option>
                  <option value="Cloud platform">Cloud platform</option>
                </select>
                <ChevronDown size={14} aria-hidden="true" />
              </label>
            </div>

            {visibleProducts.length ? (
              <div className="product-grid">
                {visibleProducts.map((product) => (
                  <article className="product-card" key={product.id}>
                    <div className="product-card-top">
                      <div className="vendor-mark" style={{ "--vendor-accent": product.accent } as React.CSSProperties}>{product.initials}</div>
                      <div className="product-heading"><span>{product.vendor}</span><h3>{product.product}</h3></div>
                      <StatusPill status={product.description.status} />
                    </div>
                    <div className="product-description"><ClaimText product={product} claim={product.description} /></div>
                    <div className="product-meta">
                      <span className="category-tag">{product.category}</span>
                      <span className="segment-tag">{product.segment}</span>
                      <span className="origin-tag"><Globe2 size={11} /> {product.countryOfOrigin}</span>
                    </div>
                    <div className="card-capability">
                      <span className="capability-label">PLATFORM</span>
                      <ClaimText product={product} claim={product.platform} />
                    </div>
                    <div className="card-footer">
                      <span className="source-count"><Database size={13} /> {product.sources.length} source{product.sources.length === 1 ? "" : "s"}</span>
                      <label className={`compare-toggle ${selectedIds.includes(product.id) ? "selected" : ""}`}>
                        <input type="checkbox" aria-label={`Compare ${product.product}`} checked={selectedIds.includes(product.id)} onChange={() => toggleSelection(product.id)} />
                        <span className="compare-check">{selectedIds.includes(product.id) && <Check size={12} />}</span>
                        Compare
                      </label>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state" role="status"><Search size={22} aria-hidden="true" /><strong>No matching products</strong><span>Try a different search or platform type.</span><button type="button" onClick={() => { setQuery(""); setSegment("All"); }}>Clear filters</button></div>
            )}
          </section>
          )}

          {activeSection === "sources" && (
          <section className="sources-section section-block" id="sources" tabIndex={-1}>
            <div className="section-heading">
              <div><div className="eyebrow section-eyebrow">02 / REFERENCE LIBRARY</div><h2>Primary sources</h2><p>Vendor documentation referenced in the catalog, with review dates and direct links.</p></div>
              <div className="catalog-count"><span>{sourceCount.toString().padStart(2, "0")}</span> SOURCES</div>
            </div>
            <div className="source-directory">
              {primarySources.map((source) => (
                <a
                  className="source-entry"
                  href={source.url}
                  key={source.id}
                  rel="noreferrer noopener"
                  target="_blank"
                  aria-label={`${source.label}, from ${source.vendor} for ${source.productName}; opens in a new tab`}
                >
                  <span className="source-entry-icon"><ExternalLink size={16} aria-hidden="true" /></span>
                  <span className="source-entry-copy"><strong>{source.label}</strong><span>{source.vendor} · {source.productName}</span></span>
                  <span className="source-entry-date">Reviewed {source.lastVerified}</span>
                </a>
              ))}
            </div>
          </section>
          )}

          {activeSection === "comparison" && (
          <section className="compare-section section-block" id="comparison" tabIndex={-1}>
            <div className="section-heading compare-heading">
              <div><div className="eyebrow section-eyebrow">03 / CAPABILITY MATRIX</div><h2>Side-by-side comparison</h2><p>Only source-backed claims are shown. “Not established” is not a negative capability rating.</p></div>
              <div className="compare-selection">{selectedProducts.length} selected<span className="selection-rule" /><span>Select products above</span></div>
            </div>
            {selectedProducts.length > 0 ? (
              <div className="comparison-scroll" role="region" aria-label="Selected virtualization platform comparison" tabIndex={0}>
                <table className="comparison-table">
                  <thead>
                    <tr><th className="comparison-label-cell" scope="col">CAPABILITY</th>
                      {selectedProducts.map((product) => (
                        <th key={product.id} scope="col">
                          <div className="table-product">
                            <span className="vendor-mark small-mark" style={{ "--vendor-accent": product.accent } as React.CSSProperties}>{product.initials}</span>
                            <span><small>{product.vendor}</small><strong>{product.product}</strong></span>
                            <button type="button" onClick={() => toggleSelection(product.id)} aria-label={`Remove ${product.product} from comparison`}><X size={14} /></button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonFields.map((field) => (
                      <tr key={field.key}>
                        <th scope="row">{field.label}</th>
                        {selectedProducts.map((product) => (
                          <td key={product.id}><ClaimText product={product} claim={product[field.key]} /></td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="compare-empty">
                <div className="compare-empty-icon"><SlidersHorizontal size={19} /></div>
                <div><strong>Build your comparison</strong><p>Select two or more products in the catalog to compare platform, migration, recovery, monitoring, deployment, licensing, and features.</p></div>
                <button type="button" onClick={() => navigateTo("catalog")}>Choose products <ArrowUpRight size={14} /></button>
              </div>
            )}
            <p className="table-note"><ShieldAlert size={14} /> Unverified fields indicate missing evidence in this curated sample, not that a product lacks the capability.</p>
          </section>
          )}

          {activeSection === "india" && (
          <section className="india-section section-block" id="india" tabIndex={-1}>
            <div className="section-heading">
              <div><div className="eyebrow section-eyebrow">04 / REGIONAL VIEW</div><h2>India landscape</h2><p>Compare provider origins while keeping India presence separate from global product documentation.</p></div>
              <span className="unverified-badge"><span /> EVIDENCE GAP</span>
            </div>
            <div className="india-panel">
              <div className="india-intro">
                <div className="india-icon"><Globe2 size={20} /></div>
                <div><span className="india-kicker">INDIA · MARKET VIEW</span><h3>Local signals need local evidence.</h3><p>No India-specific presence or comparable competitive dataset was verified in this source set. We don’t infer local availability from global product pages.</p></div>
              </div>
              <div className="india-vendors">
                {products.map((product) => (
                  <div className="india-vendor-row" key={product.id}>
                    <span className="vendor-mark mini-mark" style={{ "--vendor-accent": product.accent } as React.CSSProperties}>{product.initials}</span>
                    <span className="india-vendor-name">{product.vendor}</span>
                    <span className="india-status"><span className="status-hollow" />Not verified</span>
                  </div>
                ))}
              </div>
              <div className="india-footnote"><CircleHelp size={14} /> India presence and competition are unverified, not absent. No vendor rankings or market-share estimates are implied.</div>
            </div>
          </section>
          )}

          {activeSection === "market" && (
          <section className="market-section section-block" id="market" tabIndex={-1}>
            <div className="section-heading">
              <div><div className="eyebrow section-eyebrow">05 / MARKET SIGNALS</div><h2>Estimated market share</h2><p>Explore the sample distribution by geography. Replace demo inputs with sourced research before relying on them.</p></div>
              <span className="no-data-label"><span className="no-data-dot" /> DEMO DATA</span>
            </div>
            <div className="market-grid">
              <article className="market-card market-chart-card">
                <div className="market-card-heading">
                  <div><span className="market-overline">2026 · ILLUSTRATIVE</span><h3>Estimated platform share</h3></div>
                  <label className="market-region-select">
                    <span>REGION</span>
                    <select value={marketRegion} onChange={(event) => setMarketRegion(event.target.value as MarketRegion)} aria-label="Select market region">
                      {marketEstimates.map((estimate) => <option key={estimate.region} value={estimate.region}>{estimate.region}</option>)}
                    </select>
                    <ChevronDown size={13} aria-hidden="true" />
                  </label>
                </div>
                <div className="share-chart-layout">
                  <div className="share-bars" role="list" aria-label={`${marketRegion} illustrative market share by provider`}>
                    {marketRows.map((row) => (
                      <div className="share-bar-item" key={row.id} role="listitem">
                        <button
                          aria-pressed={selectedMarketProvider === row.id}
                          className={`share-bar-row ${selectedMarketProvider === row.id ? "share-bar-selected" : ""}`}
                          onClick={() => setSelectedMarketProvider(row.id)}
                          type="button"
                          title={`${row.label}: ${row.share}% (illustrative demo estimate)`}
                        >
                          <span className="share-bar-label">{row.label}</span>
                          <span className="share-bar-track" aria-hidden="true"><span style={{ width: `${row.share}%`, backgroundColor: row.accent }} /></span>
                          <span className="share-bar-value">{row.share}%</span>
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="share-donut-panel">
                    <span className="sr-only" aria-live="polite">{selectedMarketRow.label}: {selectedMarketRow.share}% illustrative share in {marketRegion}.</span>
                    <svg className="share-donut" viewBox="0 0 120 120" role="img" aria-label={`${marketRegion} market share distribution, illustrative demo`}>
                      <circle cx="60" cy="60" r="43" fill="none" stroke={theme === "dark" ? "#303a34" : "#e9eee9"} strokeWidth="18" />
                      {marketRows.map((row) => {
                        const segmentLength = (row.share / 100) * donutCircumference;
                        const gap = 3;
                        const visibleSegmentLength = Math.max(segmentLength - gap, 0);
                        const dashArray = `${visibleSegmentLength} ${donutCircumference - visibleSegmentLength}`;
                        const dashOffset = -donutOffset + gap / 2;
                        const isSelected = selectedMarketProvider === row.id;
                        const circle = (
                          <g key={row.id} transform="rotate(-90 60 60)">
                            {isSelected && (
                              <circle
                                cx="60"
                                cy="60"
                                r="43"
                                fill="none"
                                stroke={row.accent}
                                strokeWidth="25"
                                strokeDasharray={dashArray}
                                strokeDashoffset={dashOffset}
                                strokeLinecap="round"
                                opacity=".18"
                              />
                            )}
                            <circle
                              cx="60"
                              cy="60"
                              r="43"
                              fill="none"
                              stroke={row.accent}
                              strokeWidth={isSelected ? 18 : 15}
                              strokeDasharray={dashArray}
                              strokeDashoffset={dashOffset}
                              strokeLinecap="round"
                            />
                          </g>
                        );
                        donutOffset += segmentLength;
                        return circle;
                      })}
                      <text x="60" y="56" textAnchor="middle" className="donut-value">{selectedMarketRow.share}%</text>
                      <text x="60" y="69" textAnchor="middle" className="donut-caption">EST. SHARE</text>
                    </svg>
                    <strong>{selectedMarketRow.label}</strong>
                    <span>{marketRegion}</span>
                  </div>
                </div>
                <p className="market-foot"><ShieldAlert size={13} /> Demo estimates are illustrative placeholders, not actual market research or independently verified shares.</p>
              </article>
              <article className="market-card adoption-card">
                <div className="market-card-heading"><div><span className="market-overline">CUSTOMER SIGNALS</span><h3>Adoption &amp; competition</h3></div><span className="metric-unavailable">UNVERIFIED</span></div>
                <div className="signal-row"><span className="signal-icon"><Globe2 size={16} /></span><span><strong>India presence</strong><small>Requires India-specific primary evidence</small></span><span className="signal-state">Not verified</span></div>
                <div className="signal-row"><span className="signal-icon"><ArrowDownRight size={16} /></span><span><strong>Customer adoption</strong><small>No comparable adoption series in sources</small></span><span className="signal-state">Not verified</span></div>
                <div className="signal-row"><span className="signal-icon"><BarChart3 size={16} /></span><span><strong>India competition</strong><small>No sourced vendor ranking or share</small></span><span className="signal-state">Not verified</span></div>
                <p className="market-foot">Evidence gaps are intentional; no extrapolations from vendor marketing claims.</p>
              </article>
            </div>
          </section>
          )}

          <footer className="page-footer">
            <div className="footer-brand"><span className="footer-mark"><Boxes size={15} /></span><strong>FIELDNOTE</strong><span>·</span><span>Virtualization Intelligence</span></div>
            <div className="footer-note"><span className="footer-status" /> Evidence-led · Vendor sources reviewed 27 Nov 2026</div>
            <Link href="/" className="back-top">Back to overview <ArrowUpRight size={13} /></Link>
          </footer>
        </div>
      </section>

      {mobileNavOpen && <button aria-label="Close navigation" className="mobile-scrim" type="button" onClick={() => { setMobileNavOpen(false); mobileMenuRef.current?.focus(); }} />}
    </main>
  );
}
