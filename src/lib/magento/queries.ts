import { graphql } from "@/gql";

export const MenuCategoriesQuery = graphql(`
  query MenuCategories {
    categories {
      items {
        uid
        children {
          uid
          name
          url_key
          include_in_menu
          position
          children {
            uid
            name
            url_key
            include_in_menu
            position
          }
        }
      }
    }
  }
`);

// Počty produktů hlavních kategorií: podle nich vybíráme oblíbené kategorie
export const CategoryCountsQuery = graphql(`
  query CategoryCounts {
    categories {
      items {
        children {
          url_key
          include_in_menu
          product_count
        }
      }
    }
  }
`);

// Vybrané kategorie s obrázkem; když kategorie obrázek nemá, použije se
// fotka jejího prvního produktu
export const PopularCategoriesQuery = graphql(`
  query PopularCategories($urlKeys: [String]) {
    categories(filters: { url_key: { in: $urlKeys } }) {
      items {
        uid
        name
        url_key
        image
        product_count
        products(pageSize: 1, sort: { position: ASC }) {
          items {
            small_image {
              url
              label
            }
          }
        }
      }
    }
  }
`);

export const CategoryByUrlKeyQuery = graphql(`
  query CategoryByUrlKey($urlKey: String!) {
    categories(filters: { url_key: { eq: $urlKey } }) {
      items {
        uid
        name
        url_key
        description
        image
        product_count
        meta_title
        meta_description
        meta_keywords
        breadcrumbs {
          category_uid
          category_name
          category_url_key
        }
      }
    }
  }
`);

export const ProductListQuery = graphql(`
  query ProductList(
    $search: String
    $filter: ProductAttributeFilterInput!
    $sort: ProductAttributeSortInput
    $pageSize: Int = 40
    $currentPage: Int = 1
  ) {
    products(
      search: $search
      filter: $filter
      sort: $sort
      pageSize: $pageSize
      currentPage: $currentPage
    ) {
      total_count
      page_info {
        current_page
        page_size
        total_pages
      }
      sort_fields {
        default
        options {
          label
          value
        }
      }
      aggregations {
        attribute_code
        label
        position
        options {
          label
          value
          count
        }
      }
      items {
        uid
        sku
        name
        url_key
        stock_status
        min_sale_qty
        small_image {
          url
          label
        }
        price_range {
          minimum_price {
            final_price {
              value
              currency
            }
          }
        }
      }
    }
  }
`);

// Stránka z celého katalogu bez filtrů (pro náhodný výběr produktů)
export const CatalogPageQuery = graphql(`
  query CatalogPage($pageSize: Int!, $currentPage: Int!) {
    products(filter: {}, pageSize: $pageSize, currentPage: $currentPage) {
      total_count
      items {
        uid
        sku
        name
        url_key
        stock_status
        min_sale_qty
        small_image {
          url
          label
        }
        price_range {
          minimum_price {
            final_price {
              value
              currency
            }
          }
        }
      }
    }
  }
`);

export const ProductsByCategoryQuery = graphql(`
  query ProductsByCategory(
    $uid: String!
    $pageSize: Int = 24
    $currentPage: Int = 1
  ) {
    products(
      filter: { category_uid: { eq: $uid } }
      pageSize: $pageSize
      currentPage: $currentPage
    ) {
      total_count
      items {
        uid
        sku
        name
        url_key
        small_image {
          url
          label
        }
        price_range {
          minimum_price {
            final_price {
              value
              currency
            }
          }
        }
      }
    }
  }
`);

// Detail produktu: galerie, kategorie (pro drobečky a "Ze stejné série"),
// SEO a související produkty nastavené v adminu
export const ProductByUrlKeyQuery = graphql(`
  query ProductByUrlKey($urlKey: String!) {
    products(filter: { url_key: { eq: $urlKey } }) {
      items {
        uid
        sku
        name
        url_key
        stock_status
        min_sale_qty
        meta_title
        meta_description
        meta_keyword
        small_image {
          url
          label
        }
        media_gallery {
          url
          label
          position
          disabled
        }
        price_range {
          minimum_price {
            final_price {
              value
              currency
            }
          }
        }
        short_description {
          html
        }
        description {
          html
        }
        categories {
          uid
          name
          url_key
          level
        }
        related_products {
          uid
          sku
          name
          url_key
          stock_status
          min_sale_qty
          small_image {
            url
            label
          }
          price_range {
            minimum_price {
              final_price {
                value
                currency
              }
            }
          }
        }
      }
    }
  }
`);

export const StoreConfigQuery = graphql(`
  query StoreConfig {
    storeConfig {
      store_name
      locale
      secure_base_media_url
      cms_home_page
      cms_no_route
      # logo
      header_logo_src
      logo_alt
      logo_width
      logo_height
      # výchozí SEO (Obsah → Design → Konfigurace → HTML Head)
      default_title
      title_prefix
      title_suffix
      default_description
      default_keywords
      head_shortcut_icon
    }
  }
`);

export const CmsPageMetaQuery = graphql(`
  query CmsPageMeta($identifier: String!) {
    cmsPage(identifier: $identifier) {
      title
      meta_title
      meta_description
      meta_keywords
    }
  }
`);

// Našeptávač: pár produktů a kategorií podle hledaného výrazu
export const SearchSuggestionsQuery = graphql(`
  query SearchSuggestions($search: String!, $pageSize: Int!) {
    products(search: $search, pageSize: $pageSize) {
      total_count
      items {
        uid
        sku
        name
        url_key
        small_image {
          url
          label
        }
        price_range {
          minimum_price {
            final_price {
              value
              currency
            }
          }
        }
      }
    }
    categories(filters: { name: { match: $search } }) {
      items {
        uid
        name
        url_key
        include_in_menu
        product_count
      }
    }
  }
`);

export const CmsPageQuery = graphql(`
  query CmsPage($identifier: String!) {
    cmsPage(identifier: $identifier) {
      identifier
      url_key
      title
      content_heading
      content
      meta_title
      meta_description
      meta_keywords
    }
  }
`);

// Kurzy ze základní měny obchodu (pro přepočet částek z konfigurace)
export const ExchangeRatesQuery = graphql(`
  query ExchangeRates {
    currency {
      base_currency_code
      exchange_rates {
        currency_to
        rate
      }
    }
  }
`);
