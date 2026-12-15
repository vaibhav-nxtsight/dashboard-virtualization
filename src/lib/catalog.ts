import type { Product } from "@/data/catalog";

export type CatalogSegment = "All" | Product["segment"];

export function filterCatalog(
  items: Product[],
  query: string,
  segment: CatalogSegment,
): Product[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();

  return items.filter((product) => {
    const matchesSegment = segment === "All" || product.segment === segment;
    const searchableText = [
      product.vendor,
      product.product,
      product.category,
      product.description.text,
      product.platform.text,
      product.migration.text,
      product.disasterRecovery.text,
      product.monitoring.text,
      product.deployment.text,
      product.licensing.text,
      product.featureSet.text,
    ]
      .join(" ")
      .toLocaleLowerCase();

    return matchesSegment && (!normalizedQuery || searchableText.includes(normalizedQuery));
  });
}
