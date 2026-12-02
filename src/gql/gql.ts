/* eslint-disable */
import * as types from './graphql';



/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    "\n  query MenuCategories {\n    categories {\n      items {\n        uid\n        children {\n          uid\n          name\n          url_key\n          include_in_menu\n          position\n          children {\n            uid\n            name\n            url_key\n            include_in_menu\n            position\n          }\n        }\n      }\n    }\n  }\n": typeof types.MenuCategoriesDocument,
    "\n  query CategoryByUrlKey($urlKey: String!) {\n    categories(filters: { url_key: { eq: $urlKey } }) {\n      items {\n        uid\n        name\n        url_key\n        description\n        image\n        product_count\n        meta_title\n        meta_description\n        meta_keywords\n        breadcrumbs {\n          category_uid\n          category_name\n          category_url_key\n        }\n      }\n    }\n  }\n": typeof types.CategoryByUrlKeyDocument,
    "\n  query ProductList(\n    $filter: ProductAttributeFilterInput!\n    $sort: ProductAttributeSortInput\n    $pageSize: Int = 12\n    $currentPage: Int = 1\n  ) {\n    products(\n      filter: $filter\n      sort: $sort\n      pageSize: $pageSize\n      currentPage: $currentPage\n    ) {\n      total_count\n      page_info {\n        current_page\n        page_size\n        total_pages\n      }\n      sort_fields {\n        default\n        options {\n          label\n          value\n        }\n      }\n      aggregations {\n        attribute_code\n        label\n        position\n        options {\n          label\n          value\n          count\n        }\n      }\n      items {\n        uid\n        sku\n        name\n        url_key\n        stock_status\n        small_image {\n          url\n          label\n        }\n        price_range {\n          minimum_price {\n            final_price {\n              value\n              currency\n            }\n          }\n        }\n      }\n    }\n  }\n": typeof types.ProductListDocument,
    "\n  query ProductsByCategory(\n    $uid: String!\n    $pageSize: Int = 24\n    $currentPage: Int = 1\n  ) {\n    products(\n      filter: { category_uid: { eq: $uid } }\n      pageSize: $pageSize\n      currentPage: $currentPage\n    ) {\n      total_count\n      items {\n        uid\n        sku\n        name\n        url_key\n        small_image {\n          url\n          label\n        }\n        price_range {\n          minimum_price {\n            final_price {\n              value\n              currency\n            }\n          }\n        }\n      }\n    }\n  }\n": typeof types.ProductsByCategoryDocument,
    "\n  query ProductByUrlKey($urlKey: String!) {\n    products(filter: { url_key: { eq: $urlKey } }) {\n      items {\n        uid\n        sku\n        name\n        url_key\n        small_image {\n          url\n          label\n        }\n        price_range {\n          minimum_price {\n            final_price {\n              value\n              currency\n            }\n          }\n        }\n        description {\n          html\n        }\n      }\n    }\n  }\n": typeof types.ProductByUrlKeyDocument,
    "\n  query StoreConfig {\n    storeConfig {\n      store_name\n      locale\n      secure_base_media_url\n      cms_home_page\n      # logo\n      header_logo_src\n      logo_alt\n      logo_width\n      logo_height\n      # výchozí SEO (Obsah → Design → Konfigurace → HTML Head)\n      default_title\n      title_prefix\n      title_suffix\n      default_description\n      default_keywords\n      head_shortcut_icon\n    }\n  }\n": typeof types.StoreConfigDocument,
    "\n  query CmsPageMeta($identifier: String!) {\n    cmsPage(identifier: $identifier) {\n      title\n      meta_title\n      meta_description\n      meta_keywords\n    }\n  }\n": typeof types.CmsPageMetaDocument,
};
const documents: Documents = {
    "\n  query MenuCategories {\n    categories {\n      items {\n        uid\n        children {\n          uid\n          name\n          url_key\n          include_in_menu\n          position\n          children {\n            uid\n            name\n            url_key\n            include_in_menu\n            position\n          }\n        }\n      }\n    }\n  }\n": types.MenuCategoriesDocument,
    "\n  query CategoryByUrlKey($urlKey: String!) {\n    categories(filters: { url_key: { eq: $urlKey } }) {\n      items {\n        uid\n        name\n        url_key\n        description\n        image\n        product_count\n        meta_title\n        meta_description\n        meta_keywords\n        breadcrumbs {\n          category_uid\n          category_name\n          category_url_key\n        }\n      }\n    }\n  }\n": types.CategoryByUrlKeyDocument,
    "\n  query ProductList(\n    $filter: ProductAttributeFilterInput!\n    $sort: ProductAttributeSortInput\n    $pageSize: Int = 12\n    $currentPage: Int = 1\n  ) {\n    products(\n      filter: $filter\n      sort: $sort\n      pageSize: $pageSize\n      currentPage: $currentPage\n    ) {\n      total_count\n      page_info {\n        current_page\n        page_size\n        total_pages\n      }\n      sort_fields {\n        default\n        options {\n          label\n          value\n        }\n      }\n      aggregations {\n        attribute_code\n        label\n        position\n        options {\n          label\n          value\n          count\n        }\n      }\n      items {\n        uid\n        sku\n        name\n        url_key\n        stock_status\n        small_image {\n          url\n          label\n        }\n        price_range {\n          minimum_price {\n            final_price {\n              value\n              currency\n            }\n          }\n        }\n      }\n    }\n  }\n": types.ProductListDocument,
    "\n  query ProductsByCategory(\n    $uid: String!\n    $pageSize: Int = 24\n    $currentPage: Int = 1\n  ) {\n    products(\n      filter: { category_uid: { eq: $uid } }\n      pageSize: $pageSize\n      currentPage: $currentPage\n    ) {\n      total_count\n      items {\n        uid\n        sku\n        name\n        url_key\n        small_image {\n          url\n          label\n        }\n        price_range {\n          minimum_price {\n            final_price {\n              value\n              currency\n            }\n          }\n        }\n      }\n    }\n  }\n": types.ProductsByCategoryDocument,
    "\n  query ProductByUrlKey($urlKey: String!) {\n    products(filter: { url_key: { eq: $urlKey } }) {\n      items {\n        uid\n        sku\n        name\n        url_key\n        small_image {\n          url\n          label\n        }\n        price_range {\n          minimum_price {\n            final_price {\n              value\n              currency\n            }\n          }\n        }\n        description {\n          html\n        }\n      }\n    }\n  }\n": types.ProductByUrlKeyDocument,
    "\n  query StoreConfig {\n    storeConfig {\n      store_name\n      locale\n      secure_base_media_url\n      cms_home_page\n      # logo\n      header_logo_src\n      logo_alt\n      logo_width\n      logo_height\n      # výchozí SEO (Obsah → Design → Konfigurace → HTML Head)\n      default_title\n      title_prefix\n      title_suffix\n      default_description\n      default_keywords\n      head_shortcut_icon\n    }\n  }\n": types.StoreConfigDocument,
    "\n  query CmsPageMeta($identifier: String!) {\n    cmsPage(identifier: $identifier) {\n      title\n      meta_title\n      meta_description\n      meta_keywords\n    }\n  }\n": types.CmsPageMetaDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query MenuCategories {\n    categories {\n      items {\n        uid\n        children {\n          uid\n          name\n          url_key\n          include_in_menu\n          position\n          children {\n            uid\n            name\n            url_key\n            include_in_menu\n            position\n          }\n        }\n      }\n    }\n  }\n"): typeof import('./graphql').MenuCategoriesDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CategoryByUrlKey($urlKey: String!) {\n    categories(filters: { url_key: { eq: $urlKey } }) {\n      items {\n        uid\n        name\n        url_key\n        description\n        image\n        product_count\n        meta_title\n        meta_description\n        meta_keywords\n        breadcrumbs {\n          category_uid\n          category_name\n          category_url_key\n        }\n      }\n    }\n  }\n"): typeof import('./graphql').CategoryByUrlKeyDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ProductList(\n    $filter: ProductAttributeFilterInput!\n    $sort: ProductAttributeSortInput\n    $pageSize: Int = 12\n    $currentPage: Int = 1\n  ) {\n    products(\n      filter: $filter\n      sort: $sort\n      pageSize: $pageSize\n      currentPage: $currentPage\n    ) {\n      total_count\n      page_info {\n        current_page\n        page_size\n        total_pages\n      }\n      sort_fields {\n        default\n        options {\n          label\n          value\n        }\n      }\n      aggregations {\n        attribute_code\n        label\n        position\n        options {\n          label\n          value\n          count\n        }\n      }\n      items {\n        uid\n        sku\n        name\n        url_key\n        stock_status\n        small_image {\n          url\n          label\n        }\n        price_range {\n          minimum_price {\n            final_price {\n              value\n              currency\n            }\n          }\n        }\n      }\n    }\n  }\n"): typeof import('./graphql').ProductListDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ProductsByCategory(\n    $uid: String!\n    $pageSize: Int = 24\n    $currentPage: Int = 1\n  ) {\n    products(\n      filter: { category_uid: { eq: $uid } }\n      pageSize: $pageSize\n      currentPage: $currentPage\n    ) {\n      total_count\n      items {\n        uid\n        sku\n        name\n        url_key\n        small_image {\n          url\n          label\n        }\n        price_range {\n          minimum_price {\n            final_price {\n              value\n              currency\n            }\n          }\n        }\n      }\n    }\n  }\n"): typeof import('./graphql').ProductsByCategoryDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query ProductByUrlKey($urlKey: String!) {\n    products(filter: { url_key: { eq: $urlKey } }) {\n      items {\n        uid\n        sku\n        name\n        url_key\n        small_image {\n          url\n          label\n        }\n        price_range {\n          minimum_price {\n            final_price {\n              value\n              currency\n            }\n          }\n        }\n        description {\n          html\n        }\n      }\n    }\n  }\n"): typeof import('./graphql').ProductByUrlKeyDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query StoreConfig {\n    storeConfig {\n      store_name\n      locale\n      secure_base_media_url\n      cms_home_page\n      # logo\n      header_logo_src\n      logo_alt\n      logo_width\n      logo_height\n      # výchozí SEO (Obsah → Design → Konfigurace → HTML Head)\n      default_title\n      title_prefix\n      title_suffix\n      default_description\n      default_keywords\n      head_shortcut_icon\n    }\n  }\n"): typeof import('./graphql').StoreConfigDocument;
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n  query CmsPageMeta($identifier: String!) {\n    cmsPage(identifier: $identifier) {\n      title\n      meta_title\n      meta_description\n      meta_keywords\n    }\n  }\n"): typeof import('./graphql').CmsPageMetaDocument;


export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}
