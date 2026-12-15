import { describe, expect, it } from "vitest";
import { marketEstimates, products, sourcesForClaim } from "@/data/catalog";
import { filterCatalog } from "@/lib/catalog";

describe("filterCatalog", () => {
  it("matches vendor, product, and feature text without case sensitivity", () => {
    expect(filterCatalog(products, "NUTANIX", "All").map((product) => product.id)).toEqual([
      "nutanix-ahv",
    ]);
    expect(filterCatalog(products, "containers", "All").map((product) => product.id)).toContain(
      "proxmox-ve",
    );
  });

  it("combines segment and search filters", () => {
    expect(filterCatalog(products, "AGPL", "Hypervisor").map((product) => product.id)).toEqual([
      "proxmox-ve",
    ]);
    expect(filterCatalog(products, "AGPL", "Cloud platform")).toEqual([]);
  });

  it("treats a blank query as an unfiltered segment listing", () => {
    expect(filterCatalog(products, "  ", "Cloud platform").map((product) => product.id)).toEqual([
      "vmware-vcf",
      "redhat-openshift",
    ]);
  });

  it("includes country-of-origin data for each tracked provider", () => {
    expect(products.every((product) => product.countryOfOrigin.length > 0)).toBe(true);
    expect(products.map((product) => product.vendor)).toEqual(
      expect.arrayContaining(["VMware by Broadcom", "Proxmox", "Nutanix", "Microsoft", "Red Hat", "Xen Project", "Huawei"]),
    );
  });

  it("keeps each illustrative regional share distribution at 100 percent", () => {
    for (const estimate of marketEstimates) {
      expect(Object.values(estimate.shares).reduce((total, share) => total + share, 0)).toBe(100);
      expect(Object.keys(estimate.shares).filter((id) => id !== "other")).toEqual(
        expect.arrayContaining(products.map((product) => product.id)),
      );
    }
  });

  it("shows platform details with citations where current vendor documentation is available", () => {
    const unverifiedPlatforms = products.filter((product) => product.platform.status === "unverified");
    expect(unverifiedPlatforms.map((product) => product.id)).toEqual(["huawei-fusioncompute"]);
    expect(
      unverifiedPlatforms.flatMap((product) => sourcesForClaim(product, product.platform)),
    ).toHaveLength(1);
    for (const product of products.filter((item) => item.platform.status === "verified")) {
      expect(sourcesForClaim(product, product.platform).length).toBeGreaterThan(0);
    }
  });
});
