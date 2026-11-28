export interface Category {
  id: number;
  name: string;
  slug: string;
  url: string;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  botanicalName: string;
  description: string;
  specifications: Record<string, string>;
}

export interface Certification {
  id: number;
  certId: string;
  name: string;
  authority: string;
  certNumber: string;
  scope: string;
  validUntil: string;
  details: string;
}

export interface Feature {
  id: number;
  title: string;
  description: string;
  iconName: string;
  displayOrder: number;
}

export interface QualityPoint {
  id: number;
  content: string;
  displayOrder: number;
}

export interface CompanyInfo {
  id: number;
  registeredOfficeAddress: string;
  headOfficeAddress: string;
  contactNumbers: string[];
  emails: string[];
  website: string;
}

export function getBackendUrl(): string {
  const url = process.env.BACKEND_URL || "http://localhost:8080";
  return url.replace(/\/+$/, "");
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${getBackendUrl()}/api/categories`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch categories (${res.status})`);
    }
    return res.json();
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
}

export async function fetchCategoryProducts(
  categorySlug: string
): Promise<Product[]> {
  try {
    const res = await fetch(
      `${getBackendUrl()}/api/categories/${encodeURIComponent(categorySlug)}`,
      {
        next: { revalidate: 60 },
      }
    );
    if (!res.ok) {
      throw new Error(
        `Failed to fetch products for category ${categorySlug} (${res.status})`
      );
    }
    return res.json();
  } catch (error) {
    console.error(`Error fetching products for ${categorySlug}:`, error);
    return [];
  }
}

export async function fetchProductDetail(
  productSlug: string
): Promise<Product | null> {
  try {
    const res = await fetch(
      `${getBackendUrl()}/api/products/${encodeURIComponent(productSlug)}`,
      {
        next: { revalidate: 60 },
      }
    );
    if (!res.ok) {
      throw new Error(
        `Failed to fetch product details for ${productSlug} (${res.status})`
      );
    }
    return res.json();
  } catch (error) {
    console.error(`Error fetching product details for ${productSlug}:`, error);
    return null;
  }
}

export async function fetchCertifications(): Promise<Certification[]> {
  try {
    const res = await fetch("/api/certifications", {
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch certifications (${res.status})`);
    }
    return res.json();
  } catch (error) {
    console.error("Error fetching certifications:", error);
    return [];
  }
}

export async function fetchFeatures(): Promise<Feature[]> {
  try {
    const res = await fetch(`${getBackendUrl()}/api/features`, {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch features (${res.status})`);
    }
    return res.json();
  } catch (error) {
    console.error("Error fetching features:", error);
    return [];
  }
}

export async function fetchQualityPoints(): Promise<QualityPoint[]> {
  try {
    const res = await fetch(`${getBackendUrl()}/api/quality-points`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch quality points (${res.status})`);
    }
    return res.json();
  } catch (error) {
    console.error("Error fetching quality points:", error);
    return [];
  }
}

export async function fetchCompanyInfo(): Promise<CompanyInfo | null> {
  try {
    const res = await fetch("/api/company-info", {
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      throw new Error(`Failed to fetch company info (${res.status})`);
    }
    return res.json();
  } catch (error) {
    console.error("Error fetching company info:", error);
    return null;
  }
}
