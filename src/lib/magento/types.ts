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
  minQty: number;
};
export type Category = { uid: string; name: string; url_key: string };

export type Image = { url: string; label: string };

// Detail produktu: k údajům z karty přidává galerii, kategorii a SEO
export type ProductDetail = Product & {
  images: Image[];
  shortDescription?: string;
  // Nejhlubší kategorie produktu (drobečky, "Ze stejné série")
  category?: Category;
  meta: { title?: string; description?: string; keywords?: string };
  related: Product[];
};
export type Banner = {
  title: string;
  text?: string;
  image: string;
  href: string;
  // Text hlavního tlačítka (výchozí "Prohlédnout sortiment")
  cta?: string;
  // Druhé, vedlejší tlačítko v hero banneru
  secondary?: { label: string; href: string };
};
export type MenuItem = Category & { children: MenuItem[] };

// Dlaždice v sekci "Oblíbené kategorie" na homepage
export type CategoryTile = Category & {
  productCount: number;
  image?: { url: string; label: string };
};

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
  q?: string; // hledaný výraz (jen na /search)
  filters: Record<string, string[]>; // { price: ["10_20"], color: ["5", "7"] }
  sort?: string;
  dir?: "asc" | "desc";
  page: number;
};

export type CartItem = {
  uid: string;
  quantity: number;
  sku: string;
  name: string;
  url_key: string;
  image: { url: string; label: string };
  minQty: number;
  price: Money;
  rowTotal: Money;
};

export type Cart = {
  id: string;
  totalQuantity: number;
  items: CartItem[];
  subtotal: Money;
  // Cena dopravy, jakmile je v pokladně vybraná (je součástí grandTotal)
  shipping?: Money;
  grandTotal: Money;
};

// Výsledek akce košíku: buď nový košík, nebo chybová hláška pro uživatele
export type CartResult = { cart: Cart | null; error?: string };

// ---- Pokladna ----

export type Address = {
  firstname: string;
  lastname: string;
  company: string;
  vatId: string;
  street: string;
  city: string;
  postcode: string;
  countryCode: string;
  regionId?: number;
  telephone: string;
};

// Země v adresním formuláři. Kraje jsou vyplněné jen tam, kde je Magento vyžaduje.
export type Country = {
  code: string;
  name: string;
  regions: { id: number; name: string }[];
};

export type ShippingMethod = {
  carrierCode: string;
  methodCode: string;
  title: string;
  price: Money;
};
export type PaymentMethod = { code: string; title: string };

export type Checkout = {
  cart: Cart;
  email: string;
  shippingAddress?: Address;
  // Chybí = fakturační adresa je stejná jako doručovací
  billingAddress?: Address;
  shippingMethods: ShippingMethod[];
  selectedShipping?: ShippingMethod;
  paymentMethods: PaymentMethod[];
  selectedPayment?: string;
  // Přihlášený zákazník: e-mail je z účtu a adresy jde předvyplnit z adresáře
  isCustomer: boolean;
  suggestedShipping?: Address;
  suggestedBilling?: Address;
};

export type CheckoutAddressInput = {
  email: string;
  shipping: Address;
  billing?: Address;
};

export type CheckoutResult = { checkout: Checkout | null; error?: string };

export type CmsPage = {
  identifier: string;
  urlKey: string;
  title: string;
  heading: string; // nadpis stránky (content_heading, jinak title)
  content: string; // HTML z Magenta
  meta: { title?: string; description?: string; keywords?: string };
};

export type CustomerAddress = Address & {
  id: number;
  isDefaultShipping: boolean;
  isDefaultBilling: boolean;
};

export type CustomerOrder = {
  number: string;
  date: string; // "2026-12-14 10:30:00" (čas obchodu)
  status: string;
  total: { value: number; currency: string };
};

export type Customer = {
  firstname: string;
  lastname: string;
  email: string;
  addresses: CustomerAddress[];
  orders: CustomerOrder[];
  ordersTotal: number;
};

// Výsledek formulářů účtu (useActionState)
export type FormState = { error?: string; done?: boolean };
