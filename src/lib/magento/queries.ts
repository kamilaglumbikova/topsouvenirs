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

// Výpis produktů s filtry, řazením a stránkováním (stránka kategorie, později i vyhledávání)
export const ProductListQuery = graphql(`
  query ProductList(
    $filter: ProductAttributeFilterInput!
    $sort: ProductAttributeSortInput
    $pageSize: Int = 12
    $currentPage: Int = 1
  ) {
    products(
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

export const ProductByUrlKeyQuery = graphql(`
  query ProductByUrlKey($urlKey: String!) {
    products(filter: { url_key: { eq: $urlKey } }) {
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
        description {
          html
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
