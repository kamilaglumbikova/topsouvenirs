export type Money = { value: number; currency: string };
export type Product = {
  uid: string;
  sku: string;
  name: string;
  url_key: string;
  small_image: { url: string; label: string };
  price_range: { minimum_price: { final_price: Money } };
  description?: { html: string };
  inStock?: boolean;
};
export type Category = { uid: string; name: string; url_key: string };
export type Banner = {
  title: string;
  text?: string;
  image: string;
  href: string;
};
export type MenuItem = Category & { children: MenuItem[] };

export type CategoryDetail = Category & {
  description?: string;
  image?: string;
  productCount: number;
  meta: { title?: string; description?: string; keywords?: string };
  breadcrumbs: Category[];
};

export type FilterOption = { label: string; value: string; count: number };
export type Filter = { code: string; label: string; options: FilterOption[] };
export type SortOption = { label: string; value: string };

export type ProductList = {
  items: Product[];
  total: number;
  currentPage: number;
  totalPages: number;
  filters: Filter[];
  sortOptions: SortOption[];
  defaultSort: string;
};

// Co přijde z URL: ?price=10_20&sort=price&dir=asc&page=2
export type ListParams = {
  filters: Record<string, string[]>; // { price: ["10_20"], color: ["5", "7"] }
  sort?: string;
  dir?: "asc" | "desc";
  page: number;
};
