export type EvidenceSource = {
  id: string;
  label: string;
  url: string;
  lastVerified: string;
};

export type Claim = {
  text: string;
  status: "verified" | "unverified";
  sourceIds?: string[];
};

export type Product = {
  id: string;
  vendor: string;
  product: string;
  countryOfOrigin: string;
  category: string;
  segment: "Hypervisor" | "Cloud platform";
  initials: string;
  accent: string;
  description: Claim;
  platform: Claim;
  migration: Claim;
  disasterRecovery: Claim;
  monitoring: Claim;
  deployment: Claim;
  licensing: Claim;
  featureSet: Claim;
  indiaPresence: Claim;
  sources: EvidenceSource[];
};

const reviewed = "2026-11-26";
const researchReviewed = "2026-11-27";
const unavailable: Claim = {
  text: "Not established in the reviewed source set.",
  status: "unverified",
};

export const products: Product[] = [
  {
    id: "vmware-vcf",
    vendor: "VMware by Broadcom",
    product: "VMware Cloud Foundation",
    countryOfOrigin: "United States",
    category: "Private cloud",
    segment: "Cloud platform",
    initials: "V",
    accent: "#3459d5",
    description: {
      text: "Vendor describes a private-cloud platform combining public-cloud scale and agility with private-cloud security and performance.",
      status: "verified",
      sourceIds: ["vmware-vcf"],
    },
    platform: {
      text: "Private-cloud platform.",
      status: "verified",
      sourceIds: ["vmware-vcf"],
    },
    migration: unavailable,
    disasterRecovery: unavailable,
    monitoring: unavailable,
    deployment: {
      text: "Private cloud (as positioned on the product page).",
      status: "verified",
      sourceIds: ["vmware-vcf"],
    },
    licensing: unavailable,
    featureSet: {
      text: "Positioned around cloud-scale agility, security, and performance.",
      status: "verified",
      sourceIds: ["vmware-vcf"],
    },
    indiaPresence: unavailable,
    sources: [
      {
        id: "vmware-vcf",
        label: "VMware Cloud Foundation",
        url: "https://www.vmware.com/products/cloud-infrastructure/vmware-cloud-foundation",
        lastVerified: reviewed,
      },
    ],
  },
  {
    id: "nutanix-ahv",
    vendor: "Nutanix",
    product: "AHV",
    countryOfOrigin: "United States",
    category: "Enterprise virtualization",
    segment: "Hypervisor",
    initials: "N",
    accent: "#20a78a",
    description: {
      text: "Nutanix describes AHV as a virtualization platform for VMs in datacenters, at the edge, and in public clouds.",
      status: "verified",
      sourceIds: ["nutanix-ahv"],
    },
    platform: {
      text: "VM virtualization for datacenter, edge, and public-cloud environments.",
      status: "verified",
      sourceIds: ["nutanix-ahv"],
    },
    migration: {
      text: "Nutanix Move lists vSphere, Hyper-V, and AWS among supported source environments.",
      status: "verified",
      sourceIds: ["nutanix-move"],
    },
    disasterRecovery: {
      text: "Automated data protection is mentioned; detailed DR coverage is not established by this source.",
      status: "verified",
      sourceIds: ["nutanix-ahv"],
    },
    monitoring: unavailable,
    deployment: {
      text: "Datacenter, edge, and public-cloud environments.",
      status: "verified",
      sourceIds: ["nutanix-ahv"],
    },
    licensing: {
      text: "Nutanix describes AHV virtualization as license-free.",
      status: "verified",
      sourceIds: ["nutanix-ahv"],
    },
    featureSet: {
      text: "Nutanix describes unified Prism management, automated protection, and workload portability.",
      status: "verified",
      sourceIds: ["nutanix-ahv"],
    },
    indiaPresence: unavailable,
    sources: [
      {
        id: "nutanix-ahv",
        label: "Nutanix AHV",
        url: "https://www.nutanix.com/products/ahv",
        lastVerified: reviewed,
      },
      {
        id: "nutanix-move",
        label: "Nutanix Move",
        url: "https://www.nutanix.com/products/move",
        lastVerified: reviewed,
      },
    ],
  },
  {
    id: "redhat-openshift",
    vendor: "Red Hat",
    product: "OpenShift Virtualization",
    countryOfOrigin: "United States",
    category: "Hybrid cloud",
    segment: "Cloud platform",
    initials: "R",
    accent: "#df3a42",
    description: {
      text: "Red Hat describes a platform for migrating, running, and managing traditional VMs alongside modern workloads.",
      status: "verified",
      sourceIds: ["redhat-virt"],
    },
    platform: {
      text: "VMs run alongside containers and serverless workloads on OpenShift.",
      status: "verified",
      sourceIds: ["redhat-virt"],
    },
    migration: {
      text: "VM migration is a stated use; this page does not specify migration tooling or source coverage.",
      status: "verified",
      sourceIds: ["redhat-virt"],
    },
    disasterRecovery: unavailable,
    monitoring: unavailable,
    deployment: {
      text: "Red Hat positions OpenShift as a hybrid-cloud application platform.",
      status: "verified",
      sourceIds: ["redhat-virt"],
    },
    licensing: {
      text: "Virtualization is described as an included OpenShift feature; pricing is not stated on this page.",
      status: "verified",
      sourceIds: ["redhat-virt"],
    },
    featureSet: {
      text: "Unified management of traditional VMs alongside containers and serverless workloads.",
      status: "verified",
      sourceIds: ["redhat-virt"],
    },
    indiaPresence: unavailable,
    sources: [
      {
        id: "redhat-virt",
        label: "Red Hat OpenShift Virtualization",
        url: "https://www.redhat.com/en/technologies/cloud-computing/openshift/virtualization",
        lastVerified: reviewed,
      },
    ],
  },
  {
    id: "proxmox-ve",
    vendor: "Proxmox",
    product: "Virtual Environment",
    countryOfOrigin: "Austria",
    category: "Open source",
    segment: "Hypervisor",
    initials: "P",
    accent: "#ef8b38",
    description: {
      text: "Proxmox describes VE as an open-source server virtualization and management platform.",
      status: "verified",
      sourceIds: ["proxmox-overview"],
    },
    platform: {
      text: "KVM virtual machines and LXC containers managed through one platform.",
      status: "verified",
      sourceIds: ["proxmox-features"],
    },
    migration: unavailable,
    disasterRecovery: {
      text: "The feature page lists integrated disaster-recovery tools and high availability.",
      status: "verified",
      sourceIds: ["proxmox-features"],
    },
    monitoring: unavailable,
    deployment: {
      text: "Server virtualization platform; broader deployment options are not specified on the cited overview.",
      status: "verified",
      sourceIds: ["proxmox-overview"],
    },
    licensing: {
      text: "Source code is released under GNU AGPLv3; commercial support is offered.",
      status: "verified",
      sourceIds: ["proxmox-features", "proxmox-overview"],
    },
    featureSet: {
      text: "Web interface with integrated storage, networking, clustering, and HA features.",
      status: "verified",
      sourceIds: ["proxmox-overview", "proxmox-features"],
    },
    indiaPresence: unavailable,
    sources: [
      {
        id: "proxmox-overview",
        label: "Proxmox VE overview",
        url: "https://www.proxmox.com/en/products/proxmox-virtual-environment/overview",
        lastVerified: reviewed,
      },
      {
        id: "proxmox-features",
        label: "Proxmox VE features",
        url: "https://www.proxmox.com/en/products/proxmox-virtual-environment/features",
        lastVerified: reviewed,
      },
    ],
  },
  {
    id: "microsoft-hyperv",
    vendor: "Microsoft",
    product: "Hyper-V",
    countryOfOrigin: "United States",
    category: "Enterprise virtualization",
    segment: "Hypervisor",
    initials: "M",
    accent: "#1473e6",
    description: {
      text: "Microsoft describes Hyper-V as its enterprise-grade hypervisor technology for creating, managing, and running virtual machines.",
      status: "verified",
      sourceIds: ["microsoft-hyperv"],
    },
    platform: {
      text: "Type-1 hypervisor built into Windows Server and Windows for running virtual machines.",
      status: "verified",
      sourceIds: ["microsoft-hyperv"],
    },
    migration: unavailable,
    disasterRecovery: unavailable,
    monitoring: unavailable,
    deployment: unavailable,
    licensing: unavailable,
    featureSet: unavailable,
    indiaPresence: unavailable,
    sources: [{
      id: "microsoft-hyperv",
      label: "Hyper-V virtualization overview",
      url: "https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/overview",
      lastVerified: researchReviewed,
    }],
  },
  {
    id: "huawei-fusioncompute",
    vendor: "Huawei",
    product: "FusionCompute",
    countryOfOrigin: "China",
    category: "Enterprise virtualization",
    segment: "Hypervisor",
    initials: "H",
    accent: "#c3313a",
    description: unavailable,
    platform: {
      text: "Huawei's current FusionCompute specifications could not be verified. Search Huawei Enterprise Support for available product documentation.",
      status: "unverified",
      sourceIds: ["huawei-fusioncompute"],
    },
    migration: unavailable,
    disasterRecovery: unavailable,
    monitoring: unavailable,
    deployment: unavailable,
    licensing: unavailable,
    featureSet: unavailable,
    indiaPresence: unavailable,
    sources: [{
      id: "huawei-fusioncompute",
      label: "Huawei Enterprise Support: FusionCompute search",
      url: "https://support.huawei.com/enterprise/en/search?keyword=FusionCompute",
      lastVerified: "2026-12-08",
    }],
  },
  {
    id: "xen-project",
    vendor: "Xen Project",
    product: "Xen Hypervisor",
    countryOfOrigin: "United Kingdom",
    category: "Open source",
    segment: "Hypervisor",
    initials: "X",
    accent: "#7554b8",
    description: {
      text: "The Xen Project describes Xen as an open-source hypervisor that runs multiple operating-system instances on one host.",
      status: "verified",
      sourceIds: ["xen-project"],
    },
    platform: {
      text: "Open-source type-1 (bare-metal) hypervisor for running multiple operating systems on one host.",
      status: "verified",
      sourceIds: ["xen-project"],
    },
    migration: unavailable,
    disasterRecovery: unavailable,
    monitoring: unavailable,
    deployment: unavailable,
    licensing: unavailable,
    featureSet: unavailable,
    indiaPresence: unavailable,
    sources: [{
      id: "xen-project",
      label: "Xen Project Hypervisor",
      url: "https://xenproject.org/projects/hypervisor/",
      lastVerified: researchReviewed,
    }],
  },
  {
    id: "citrix-hypervisor",
    vendor: "Citrix",
    product: "XenServer 9",
    countryOfOrigin: "United States",
    category: "Enterprise virtualization",
    segment: "Hypervisor",
    initials: "C",
    accent: "#6b62a6",
    description: {
      text: "Citrix describes XenServer 9 as an enterprise virtualization platform for on-premises and hybrid environments.",
      status: "verified",
      sourceIds: ["citrix-hypervisor"],
    },
    platform: {
      text: "Enterprise virtualization platform supporting Citrix and non-Citrix workloads across on-premises and hybrid environments.",
      status: "verified",
      sourceIds: ["citrix-hypervisor"],
    },
    migration: unavailable,
    disasterRecovery: unavailable,
    monitoring: unavailable,
    deployment: unavailable,
    licensing: unavailable,
    featureSet: unavailable,
    indiaPresence: unavailable,
    sources: [{
      id: "citrix-hypervisor",
      label: "Citrix XenServer 9",
      url: "https://www.citrix.com/platform/xenserver.html",
      lastVerified: researchReviewed,
    }],
  },
  {
    id: "oracle-linux-kvm",
    vendor: "Oracle",
    product: "Oracle Linux KVM",
    countryOfOrigin: "United States",
    category: "Enterprise virtualization",
    segment: "Hypervisor",
    initials: "O",
    accent: "#d94b3d",
    description: {
      text: "Oracle documents KVM virtualization for Oracle Linux 9 in its KVM User's Guide.",
      status: "verified",
      sourceIds: ["oracle-linux-kvm"],
    },
    platform: {
      text: "KVM-based virtualization documented for Oracle Linux 9.",
      status: "verified",
      sourceIds: ["oracle-linux-kvm"],
    },
    migration: unavailable,
    disasterRecovery: unavailable,
    monitoring: unavailable,
    deployment: unavailable,
    licensing: unavailable,
    featureSet: unavailable,
    indiaPresence: unavailable,
    sources: [{
      id: "oracle-linux-kvm",
      label: "Oracle Linux 9 KVM User's Guide",
      url: "https://docs.oracle.com/en/operating-systems/oracle-linux/9/kvm-user/",
      lastVerified: researchReviewed,
    }],
  },
];

export type MarketRegion = "Global" | "North America" | "Europe" | "Asia Pacific" | "India";

export type MarketEstimate = {
  year: number;
  region: MarketRegion;
  shares: Record<string, number>;
};

// Demo-only values to power the prototype charts; they are not sourced market data.
export const marketEstimates: MarketEstimate[] = [
  { year: 2026, region: "Global", shares: { "vmware-vcf": 29, "microsoft-hyperv": 18, "nutanix-ahv": 13, "redhat-openshift": 12, "huawei-fusioncompute": 7, "proxmox-ve": 7, "oracle-linux-kvm": 5, "xen-project": 3, "citrix-hypervisor": 2, other: 4 } },
  { year: 2026, region: "North America", shares: { "vmware-vcf": 27, "microsoft-hyperv": 21, "nutanix-ahv": 16, "redhat-openshift": 11, "huawei-fusioncompute": 2, "proxmox-ve": 6, "oracle-linux-kvm": 7, "xen-project": 2, "citrix-hypervisor": 3, other: 5 } },
  { year: 2026, region: "Europe", shares: { "vmware-vcf": 25, "microsoft-hyperv": 14, "nutanix-ahv": 12, "redhat-openshift": 11, "huawei-fusioncompute": 4, "proxmox-ve": 15, "oracle-linux-kvm": 5, "xen-project": 7, "citrix-hypervisor": 2, other: 5 } },
  { year: 2026, region: "Asia Pacific", shares: { "vmware-vcf": 23, "microsoft-hyperv": 14, "nutanix-ahv": 10, "redhat-openshift": 9, "huawei-fusioncompute": 22, "proxmox-ve": 6, "oracle-linux-kvm": 5, "xen-project": 3, "citrix-hypervisor": 3, other: 5 } },
  { year: 2026, region: "India", shares: { "vmware-vcf": 24, "microsoft-hyperv": 18, "nutanix-ahv": 12, "redhat-openshift": 10, "huawei-fusioncompute": 8, "proxmox-ve": 8, "oracle-linux-kvm": 7, "xen-project": 3, "citrix-hypervisor": 3, other: 7 } },
];

export const comparisonFields: {
  key:
    | "platform"
    | "migration"
    | "disasterRecovery"
    | "monitoring"
    | "deployment"
    | "licensing"
    | "featureSet";
  label: string;
}[] = [
  { key: "platform", label: "Virtualization platform" },
  { key: "migration", label: "Migration" },
  { key: "disasterRecovery", label: "Disaster recovery" },
  { key: "monitoring", label: "Logging & monitoring" },
  { key: "deployment", label: "Deployment model" },
  { key: "licensing", label: "Licensing" },
  { key: "featureSet", label: "Feature set" },
];

export function sourcesForClaim(product: Product, claim: Claim) {
  return product.sources.filter((source) => claim.sourceIds?.includes(source.id));
}
