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

export function getBackendUrl(): string {
  const url =
    process.env.BACKEND_URL ||
    process.env.NEXT_PUBLIC_BACKEND_URL ||
    "http://localhost:8080";
  return url.replace(/\/+$/, "");
}

export async function fetchCategories(): Promise<Category[]> {
  try {
    const res = await fetch(`${getBackendUrl()}/api/categories`, {
      next: { revalidate: 60 },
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
