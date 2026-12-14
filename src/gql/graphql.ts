/* eslint-disable */
import type { DocumentTypeDecoration } from '@graphql-typed-document-node/core';
/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** Specifies selected option for a select or multiselect attribute value. */
export type AttributeInputSelectedOption = {
  /** The attribute option value. */
  value: string;
};

/** Specifies the value for attribute. */
export type AttributeValueInput = {
  /** The code of the attribute. */
  attribute_code: string;
  /** An array containing selected options for a select or multiselect attribute. */
  selected_options?: Array<AttributeInputSelectedOption | null | undefined> | null | undefined;
  /** The value assigned to the attribute. */
  value?: string | null | undefined;
};

/** Defines the billing address. */
export type BillingAddressInput = {
  /** Defines a billing address. */
  address?: CartAddressInput | null | undefined;
  /** An ID from the customer's address book that uniquely identifies the address to be used for billing. */
  customer_address_id?: number | null | undefined;
  /** Indicates whether to set the billing address to be the same as the existing shipping address on the cart. */
  same_as_shipping?: boolean | null | undefined;
  /** Indicates whether to set the shipping address to be the same as this billing address. */
  use_for_shipping?: boolean | null | undefined;
};

/** Defines the billing or shipping address to be applied to the cart. */
export type CartAddressInput = {
  /** The city specified for the billing or shipping address. */
  city: string;
  /** The company specified for the billing or shipping address. */
  company?: string | null | undefined;
  /** The country code and label for the billing or shipping address. */
  country_code: string;
  /** The customer's fax number. */
  fax?: string | null | undefined;
  /** The first name of the customer or guest. */
  firstname: string;
  /** The last name of the customer or guest. */
  lastname: string;
  /** The middle name of the person associated with the billing/shipping address. */
  middlename?: string | null | undefined;
  /** The ZIP or postal code of the billing or shipping address. */
  postcode?: string | null | undefined;
  /** An honorific, such as Dr., Mr., or Mrs. */
  prefix?: string | null | undefined;
  /** A string that defines the state or province of the billing or shipping address. */
  region?: string | null | undefined;
  /** An integer that defines the state or province of the billing or shipping address. */
  region_id?: number | null | undefined;
  /** Determines whether to save the address in the customer's address book. The default value is true. */
  save_in_address_book?: boolean | null | undefined;
  /** An array containing the street for the billing or shipping address. */
  street: Array<string | null | undefined>;
  /** A value such as Sr., Jr., or III. */
  suffix?: string | null | undefined;
  /** The telephone number for the billing or shipping address. */
  telephone?: string | null | undefined;
  /** The VAT company number for billing or shipping address. */
  vat_id?: string | null | undefined;
};

export type CartUserInputErrorType =
  | 'COULD_NOT_FIND_CART_ITEM'
  | 'INSUFFICIENT_STOCK'
  | 'INVALID_PARAMETER_VALUE'
  | 'NOT_SALABLE'
  | 'PRODUCT_NOT_FOUND'
  | 'REQUIRED_PARAMETER_MISSING'
  | 'UNDEFINED';

/** The list of country codes. */
export type CountryCodeEnum =
  /** Andorra */
  | 'AD'
  /** United Arab Emirates */
  | 'AE'
  /** Afghanistan */
  | 'AF'
  /** Antigua & Barbuda */
  | 'AG'
  /** Anguilla */
  | 'AI'
  /** Albania */
  | 'AL'
  /** Armenia */
  | 'AM'
  /** Netherlands Antilles */
  | 'AN'
  /** Angola */
  | 'AO'
  /** Antarctica */
  | 'AQ'
  /** Argentina */
  | 'AR'
  /** American Samoa */
  | 'AS'
  /** Austria */
  | 'AT'
  /** Australia */
  | 'AU'
  /** Aruba */
  | 'AW'
  /** Åland Islands */
  | 'AX'
  /** Azerbaijan */
  | 'AZ'
  /** Bosnia & Herzegovina */
  | 'BA'
  /** Barbados */
  | 'BB'
  /** Bangladesh */
  | 'BD'
  /** Belgium */
  | 'BE'
  /** Burkina Faso */
  | 'BF'
  /** Bulgaria */
  | 'BG'
  /** Bahrain */
  | 'BH'
  /** Burundi */
  | 'BI'
  /** Benin */
  | 'BJ'
  /** St. Barthélemy */
  | 'BL'
  /** Bermuda */
  | 'BM'
  /** Brunei */
  | 'BN'
  /** Bolivia */
  | 'BO'
  /** Brazil */
  | 'BR'
  /** Bahamas */
  | 'BS'
  /** Bhutan */
  | 'BT'
  /** Bouvet Island */
  | 'BV'
  /** Botswana */
  | 'BW'
  /** Belarus */
  | 'BY'
  /** Belize */
  | 'BZ'
  /** Canada */
  | 'CA'
  /** Cocos (Keeling) Islands */
  | 'CC'
  /** Congo-Kinshasa */
  | 'CD'
  /** Central African Republic */
  | 'CF'
  /** Congo-Brazzaville */
  | 'CG'
  /** Switzerland */
  | 'CH'
  /** Côte d’Ivoire */
  | 'CI'
  /** Cook Islands */
  | 'CK'
  /** Chile */
  | 'CL'
  /** Cameroon */
  | 'CM'
  /** China */
  | 'CN'
  /** Colombia */
  | 'CO'
  /** Costa Rica */
  | 'CR'
  /** Cuba */
  | 'CU'
  /** Cape Verde */
  | 'CV'
  /** Christmas Island */
  | 'CX'
  /** Cyprus */
  | 'CY'
  /** Czech Republic */
  | 'CZ'
  /** Germany */
  | 'DE'
  /** Djibouti */
  | 'DJ'
  /** Denmark */
  | 'DK'
  /** Dominica */
  | 'DM'
  /** Dominican Republic */
  | 'DO'
  /** Algeria */
  | 'DZ'
  /** Ecuador */
  | 'EC'
  /** Estonia */
  | 'EE'
  /** Egypt */
  | 'EG'
  /** Western Sahara */
  | 'EH'
  /** Eritrea */
  | 'ER'
  /** Spain */
  | 'ES'
  /** Ethiopia */
  | 'ET'
  /** Finland */
  | 'FI'
  /** Fiji */
  | 'FJ'
  /** Falkland Islands */
  | 'FK'
  /** Micronesia */
  | 'FM'
  /** Faroe Islands */
  | 'FO'
  /** France */
  | 'FR'
  /** Gabon */
  | 'GA'
  /** United Kingdom */
  | 'GB'
  /** Grenada */
  | 'GD'
  /** Georgia */
  | 'GE'
  /** French Guiana */
  | 'GF'
  /** Guernsey */
  | 'GG'
  /** Ghana */
  | 'GH'
  /** Gibraltar */
  | 'GI'
  /** Greenland */
  | 'GL'
  /** Gambia */
  | 'GM'
  /** Guinea */
  | 'GN'
  /** Guadeloupe */
  | 'GP'
  /** Equatorial Guinea */
  | 'GQ'
  /** Greece */
  | 'GR'
  /** South Georgia & South Sandwich Islands */
  | 'GS'
  /** Guatemala */
  | 'GT'
  /** Guam */
  | 'GU'
  /** Guinea-Bissau */
  | 'GW'
  /** Guyana */
  | 'GY'
  /** Hong Kong SAR China */
  | 'HK'
  /** Heard &amp; McDonald Islands */
  | 'HM'
  /** Honduras */
  | 'HN'
  /** Croatia */
  | 'HR'
  /** Haiti */
  | 'HT'
  /** Hungary */
  | 'HU'
  /** Indonesia */
  | 'ID'
  /** Ireland */
  | 'IE'
  /** Israel */
  | 'IL'
  /** Isle of Man */
  | 'IM'
  /** India */
  | 'IN'
  /** British Indian Ocean Territory */
  | 'IO'
  /** Iraq */
  | 'IQ'
  /** Iran */
  | 'IR'
  /** Iceland */
  | 'IS'
  /** Italy */
  | 'IT'
  /** Jersey */
  | 'JE'
  /** Jamaica */
  | 'JM'
  /** Jordan */
  | 'JO'
  /** Japan */
  | 'JP'
  /** Kenya */
  | 'KE'
  /** Kyrgyzstan */
  | 'KG'
  /** Cambodia */
  | 'KH'
  /** Kiribati */
  | 'KI'
  /** Comoros */
  | 'KM'
  /** St. Kitts & Nevis */
  | 'KN'
  /** North Korea */
  | 'KP'
  /** South Korea */
  | 'KR'
  /** Kuwait */
  | 'KW'
  /** Cayman Islands */
  | 'KY'
  /** Kazakhstan */
  | 'KZ'
  /** Laos */
  | 'LA'
  /** Lebanon */
  | 'LB'
  /** St. Lucia */
  | 'LC'
  /** Liechtenstein */
  | 'LI'
  /** Sri Lanka */
  | 'LK'
  /** Liberia */
  | 'LR'
  /** Lesotho */
  | 'LS'
  /** Lithuania */
  | 'LT'
  /** Luxembourg */
  | 'LU'
  /** Latvia */
  | 'LV'
  /** Libya */
  | 'LY'
  /** Morocco */
  | 'MA'
  /** Monaco */
  | 'MC'
  /** Moldova */
  | 'MD'
  /** Montenegro */
  | 'ME'
  /** St. Martin */
  | 'MF'
  /** Madagascar */
  | 'MG'
  /** Marshall Islands */
  | 'MH'
  /** Macedonia */
  | 'MK'
  /** Mali */
  | 'ML'
  /** Myanmar (Burma) */
  | 'MM'
  /** Mongolia */
  | 'MN'
  /** Macau SAR China */
  | 'MO'
  /** Northern Mariana Islands */
  | 'MP'
  /** Martinique */
  | 'MQ'
  /** Mauritania */
  | 'MR'
  /** Montserrat */
  | 'MS'
  /** Malta */
  | 'MT'
  /** Mauritius */
  | 'MU'
  /** Maldives */
  | 'MV'
  /** Malawi */
  | 'MW'
  /** Mexico */
  | 'MX'
  /** Malaysia */
  | 'MY'
  /** Mozambique */
  | 'MZ'
  /** Namibia */
  | 'NA'
  /** New Caledonia */
  | 'NC'
  /** Niger */
  | 'NE'
  /** Norfolk Island */
  | 'NF'
  /** Nigeria */
  | 'NG'
  /** Nicaragua */
  | 'NI'
  /** Netherlands */
  | 'NL'
  /** Norway */
  | 'NO'
  /** Nepal */
  | 'NP'
  /** Nauru */
  | 'NR'
  /** Niue */
  | 'NU'
  /** New Zealand */
  | 'NZ'
  /** Oman */
  | 'OM'
  /** Panama */
  | 'PA'
  /** Peru */
  | 'PE'
  /** French Polynesia */
  | 'PF'
  /** Papua New Guinea */
  | 'PG'
  /** Philippines */
  | 'PH'
  /** Pakistan */
  | 'PK'
  /** Poland */
  | 'PL'
  /** St. Pierre & Miquelon */
  | 'PM'
  /** Pitcairn Islands */
  | 'PN'
  /** Palestinian Territories */
  | 'PS'
  /** Portugal */
  | 'PT'
  /** Palau */
  | 'PW'
  /** Paraguay */
  | 'PY'
  /** Qatar */
  | 'QA'
  /** Réunion */
  | 'RE'
  /** Romania */
  | 'RO'
  /** Serbia */
  | 'RS'
  /** Russia */
  | 'RU'
  /** Rwanda */
  | 'RW'
  /** Saudi Arabia */
  | 'SA'
  /** Solomon Islands */
  | 'SB'
  /** Seychelles */
  | 'SC'
  /** Sudan */
  | 'SD'
  /** Sweden */
  | 'SE'
  /** Singapore */
  | 'SG'
  /** St. Helena */
  | 'SH'
  /** Slovenia */
  | 'SI'
  /** Svalbard & Jan Mayen */
  | 'SJ'
  /** Slovakia */
  | 'SK'
  /** Sierra Leone */
  | 'SL'
  /** San Marino */
  | 'SM'
  /** Senegal */
  | 'SN'
  /** Somalia */
  | 'SO'
  /** Suriname */
  | 'SR'
  /** São Tomé & Príncipe */
  | 'ST'
  /** El Salvador */
  | 'SV'
  /** Syria */
  | 'SY'
  /** Eswatini */
  | 'SZ'
  /** Turks & Caicos Islands */
  | 'TC'
  /** Chad */
  | 'TD'
  /** French Southern Territories */
  | 'TF'
  /** Togo */
  | 'TG'
  /** Thailand */
  | 'TH'
  /** Tajikistan */
  | 'TJ'
  /** Tokelau */
  | 'TK'
  /** Timor-Leste */
  | 'TL'
  /** Turkmenistan */
  | 'TM'
  /** Tunisia */
  | 'TN'
  /** Tonga */
  | 'TO'
  /** Turkey */
  | 'TR'
  /** Trinidad & Tobago */
  | 'TT'
  /** Tuvalu */
  | 'TV'
  /** Taiwan */
  | 'TW'
  /** Tanzania */
  | 'TZ'
  /** Ukraine */
  | 'UA'
  /** Uganda */
  | 'UG'
  /** U.S. Outlying Islands */
  | 'UM'
  /** United States */
  | 'US'
  /** Uruguay */
  | 'UY'
  /** Uzbekistan */
  | 'UZ'
  /** Vatican City */
  | 'VA'
  /** St. Vincent & Grenadines */
  | 'VC'
  /** Venezuela */
  | 'VE'
  /** British Virgin Islands */
  | 'VG'
  /** U.S. Virgin Islands */
  | 'VI'
  /** Vietnam */
  | 'VN'
  /** Vanuatu */
  | 'VU'
  /** Wallis & Futuna */
  | 'WF'
  /** Samoa */
  | 'WS'
  /** Yemen */
  | 'YE'
  /** Mayotte */
  | 'YT'
  /** South Africa */
  | 'ZA'
  /** Zambia */
  | 'ZM'
  /** Zimbabwe */
  | 'ZW';

/** The list of available currency codes. */
export type CurrencyEnum =
  | 'AED'
  | 'AFN'
  | 'ALL'
  | 'AMD'
  | 'ANG'
  | 'AOA'
  | 'ARS'
  | 'AUD'
  | 'AWG'
  | 'AZM'
  | 'AZN'
  | 'BAM'
  | 'BBD'
  | 'BDT'
  | 'BGN'
  | 'BHD'
  | 'BIF'
  | 'BMD'
  | 'BND'
  | 'BOB'
  | 'BRL'
  | 'BSD'
  | 'BTN'
  | 'BUK'
  | 'BWP'
  | 'BYN'
  | 'BZD'
  | 'CAD'
  | 'CDF'
  | 'CHE'
  | 'CHF'
  | 'CHW'
  | 'CLP'
  | 'CNY'
  | 'COP'
  | 'CRC'
  | 'CUP'
  | 'CVE'
  | 'CZK'
  | 'DJF'
  | 'DKK'
  | 'DOP'
  | 'DZD'
  | 'EEK'
  | 'EGP'
  | 'ERN'
  | 'ETB'
  | 'EUR'
  | 'FJD'
  | 'FKP'
  | 'GBP'
  | 'GEK'
  | 'GEL'
  | 'GHS'
  | 'GIP'
  | 'GMD'
  | 'GNF'
  | 'GQE'
  | 'GTQ'
  | 'GYD'
  | 'HKD'
  | 'HNL'
  | 'HRK'
  | 'HTG'
  | 'HUF'
  | 'IDR'
  | 'ILS'
  | 'INR'
  | 'IQD'
  | 'IRR'
  | 'ISK'
  | 'JMD'
  | 'JOD'
  | 'JPY'
  | 'KES'
  | 'KGS'
  | 'KHR'
  | 'KMF'
  | 'KPW'
  | 'KRW'
  | 'KWD'
  | 'KYD'
  | 'KZT'
  | 'LAK'
  | 'LBP'
  | 'LKR'
  | 'LRD'
  | 'LSL'
  | 'LSM'
  | 'LTL'
  | 'LVL'
  | 'LYD'
  | 'MAD'
  | 'MDL'
  | 'MGA'
  | 'MKD'
  | 'MMK'
  | 'MNT'
  | 'MOP'
  | 'MRO'
  | 'MUR'
  | 'MVR'
  | 'MWK'
  | 'MXN'
  | 'MYR'
  | 'MZN'
  | 'NAD'
  | 'NGN'
  | 'NIC'
  | 'NOK'
  | 'NPR'
  | 'NZD'
  | 'OMR'
  | 'PAB'
  | 'PEN'
  | 'PGK'
  | 'PHP'
  | 'PKR'
  | 'PLN'
  | 'PYG'
  | 'QAR'
  | 'RHD'
  | 'ROL'
  | 'RON'
  | 'RSD'
  | 'RUB'
  | 'RWF'
  | 'SAR'
  | 'SBD'
  | 'SCR'
  | 'SDG'
  | 'SEK'
  | 'SGD'
  | 'SHP'
  | 'SKK'
  | 'SLL'
  | 'SOS'
  | 'SRD'
  | 'STD'
  | 'SVC'
  | 'SYP'
  | 'SZL'
  | 'THB'
  | 'TJS'
  | 'TMM'
  | 'TND'
  | 'TOP'
  | 'TRL'
  | 'TRY'
  | 'TTD'
  | 'TWD'
  | 'TZS'
  | 'UAH'
  | 'UGX'
  | 'USD'
  | 'UYU'
  | 'UZS'
  | 'VEB'
  | 'VEF'
  | 'VND'
  | 'VUV'
  | 'WST'
  | 'XCD'
  | 'XOF'
  | 'XPF'
  | 'YER'
  | 'YTL'
  | 'ZAR'
  | 'ZMK'
  | 'ZWD';

/** An input object for creating a customer. */
export type CustomerCreateInput = {
  /** Indicates whether the customer has enabled remote shopping assistance. */
  allow_remote_shopping_assistance?: boolean | null | undefined;
  /** The customer's custom attributes. */
  custom_attributes?: Array<AttributeValueInput | null | undefined> | null | undefined;
  /** The customer's date of birth. */
  date_of_birth?: string | null | undefined;
  dob?: string | null | undefined;
  /** The customer's email address. */
  email: string;
  /** The customer's first name. */
  firstname: string;
  /** The customer's gender (Male - 1, Female - 2). */
  gender?: number | null | undefined;
  /** Indicates whether the customer is subscribed to the company's newsletter. */
  is_subscribed?: boolean | null | undefined;
  /** The customer's family name. */
  lastname: string;
  /** The customer's middle name. */
  middlename?: string | null | undefined;
  /** The customer's password. */
  password?: string | null | undefined;
  /** An honorific, such as Dr., Mr., or Mrs. */
  prefix?: string | null | undefined;
  /** A value such as Sr., Jr., or III. */
  suffix?: string | null | undefined;
  /** The customer's Tax/VAT number (for corporate customers). */
  taxvat?: string | null | undefined;
};

/** Defines a filter that matches the input exactly. */
export type FilterEqualTypeInput = {
  /** Use this attribute to exactly match the specified string. For example, to filter on a specific category ID, specify a value such as `5`. */
  eq?: string | null | undefined;
  /** Use this attribute to filter on an array of values. For example, to filter on category IDs 4, 5, and 6, specify a value of `["4", "5", "6"]`. */
  in?: Array<string | null | undefined> | null | undefined;
};

export type FilterMatchTypeEnum =
  | 'FULL'
  | 'PARTIAL';

/** Defines a filter that performs a fuzzy search. */
export type FilterMatchTypeInput = {
  /** Use this attribute to fuzzy match the specified string. For example, to filter on a specific SKU, specify a value such as `24-MB01`. */
  match?: string | null | undefined;
  /** Filter match type for fine-tuned results. Possible values FULL or PARTIAL. If match_type is not provided, returned results will default to FULL match. */
  match_type?: FilterMatchTypeEnum | null | undefined;
};

/** Defines a filter that matches a range of values, such as prices or dates. */
export type FilterRangeTypeInput = {
  /** Use this attribute to specify the lowest possible value in the range. */
  from?: string | null | undefined;
  /** Use this attribute to specify the highest possible value in the range. */
  to?: string | null | undefined;
};

export type PlaceOrderErrorCodes =
  | 'CART_NOT_ACTIVE'
  | 'CART_NOT_FOUND'
  | 'GUEST_EMAIL_MISSING'
  | 'UNABLE_TO_PLACE_ORDER'
  | 'UNDEFINED';

/** Defines the filters to be used in the search. A filter contains at least one attribute, a comparison operator, and the value that is being searched for. */
export type ProductAttributeFilterInput = {
  /** Deprecated: use `category_uid` to filter product by category ID. */
  category_id?: FilterEqualTypeInput | null | undefined;
  /** Filter product by the unique ID for a `CategoryInterface` object. */
  category_uid?: FilterEqualTypeInput | null | undefined;
  /** Filter product by category URL path. */
  category_url_path?: FilterEqualTypeInput | null | undefined;
  /** Attribute label: Description */
  description?: FilterMatchTypeInput | null | undefined;
  /** Attribute label: Název položky */
  name?: FilterMatchTypeInput | null | undefined;
  /** Attribute label: Price */
  price?: FilterRangeTypeInput | null | undefined;
  /** Attribute label: Short Description */
  short_description?: FilterMatchTypeInput | null | undefined;
  /** Attribute label: Kód položky */
  sku?: FilterEqualTypeInput | null | undefined;
  /** The part of the URL that identifies the product */
  url_key?: FilterEqualTypeInput | null | undefined;
};

/** Specifies the attribute to use for sorting search results and indicates whether the results are sorted in ascending or descending order. It's possible to sort products using searchable attributes with enabled 'Use in Filter Options' option */
export type ProductAttributeSortInput = {
  /** Attribute label: Název položky */
  name?: SortEnum | null | undefined;
  /** Sort by the position assigned to each product. */
  position?: SortEnum | null | undefined;
  /** Attribute label: Price */
  price?: SortEnum | null | undefined;
  /** Sort by the search relevance score (default). */
  relevance?: SortEnum | null | undefined;
};

/** This enumeration states whether a product stock status is in stock or out of stock */
export type ProductStockStatus =
  | 'IN_STOCK'
  | 'OUT_OF_STOCK';

/** Indicates whether to return results in ascending or descending order. */
export type SortEnum =
  | 'ASC'
  | 'DESC';

export type CartFieldsFragment = { id: string, total_quantity: number, itemsV2: { items: Array<
      | { uid: string, quantity: number, product:
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
        , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
      | { uid: string, quantity: number, product:
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
        , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
      | { uid: string, quantity: number, product:
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
        , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
      | { uid: string, quantity: number, product:
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
        , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
      | { uid: string, quantity: number, product:
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
        , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
     | null> } | null, shipping_addresses: Array<{ selected_shipping_method: { price_incl_tax: { value: number | null, currency: CurrencyEnum | null } } | null } | null>, prices: { subtotal_including_tax: { value: number | null, currency: CurrencyEnum | null } | null, grand_total: { value: number | null, currency: CurrencyEnum | null } | null } | null };

export type CreateGuestCartMutationVariables = Exact<{ [key: string]: never; }>;


export type CreateGuestCartMutation = { createGuestCart: { cart: { id: string } | null } | null };

export type CartQueryVariables = Exact<{
  cartId: string;
}>;


export type CartQuery = { cart: { id: string, total_quantity: number, itemsV2: { items: Array<
        | { uid: string, quantity: number, product:
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
        | { uid: string, quantity: number, product:
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
        | { uid: string, quantity: number, product:
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
        | { uid: string, quantity: number, product:
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
        | { uid: string, quantity: number, product:
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
       | null> } | null, shipping_addresses: Array<{ selected_shipping_method: { price_incl_tax: { value: number | null, currency: CurrencyEnum | null } } | null } | null>, prices: { subtotal_including_tax: { value: number | null, currency: CurrencyEnum | null } | null, grand_total: { value: number | null, currency: CurrencyEnum | null } | null } | null } | null };

export type AddToCartMutationVariables = Exact<{
  cartId: string;
  sku: string;
  quantity: number;
}>;


export type AddToCartMutation = { addProductsToCart: { cart: { id: string, total_quantity: number, itemsV2: { items: Array<
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
         | null> } | null, shipping_addresses: Array<{ selected_shipping_method: { price_incl_tax: { value: number | null, currency: CurrencyEnum | null } } | null } | null>, prices: { subtotal_including_tax: { value: number | null, currency: CurrencyEnum | null } | null, grand_total: { value: number | null, currency: CurrencyEnum | null } | null } | null }, user_errors: Array<
      | { code: CartUserInputErrorType, message: string }
      | { code: CartUserInputErrorType, message: string }
     | null> } | null };

export type UpdateCartItemMutationVariables = Exact<{
  cartId: string;
  uid: string | number;
  quantity: number;
}>;


export type UpdateCartItemMutation = { updateCartItems: { cart: { id: string, total_quantity: number, itemsV2: { items: Array<
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
         | null> } | null, shipping_addresses: Array<{ selected_shipping_method: { price_incl_tax: { value: number | null, currency: CurrencyEnum | null } } | null } | null>, prices: { subtotal_including_tax: { value: number | null, currency: CurrencyEnum | null } | null, grand_total: { value: number | null, currency: CurrencyEnum | null } | null } | null } } | null };

export type RemoveCartItemMutationVariables = Exact<{
  cartId: string;
  uid: string | number;
}>;


export type RemoveCartItemMutation = { removeItemFromCart: { cart: { id: string, total_quantity: number, itemsV2: { items: Array<
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
         | null> } | null, shipping_addresses: Array<{ selected_shipping_method: { price_incl_tax: { value: number | null, currency: CurrencyEnum | null } } | null } | null>, prices: { subtotal_including_tax: { value: number | null, currency: CurrencyEnum | null } | null, grand_total: { value: number | null, currency: CurrencyEnum | null } | null } | null } } | null };

export type CheckoutFieldsFragment = { email: string | null, id: string, total_quantity: number, shipping_addresses: Array<{ firstname: string, lastname: string, company: string | null, vat_id: string | null, street: Array<string | null>, city: string, postcode: string | null, telephone: string | null, country: { code: string }, region: { region_id: number | null } | null, available_shipping_methods: Array<{ carrier_code: string, carrier_title: string, method_code: string | null, method_title: string | null, available: boolean, price_incl_tax: { value: number | null, currency: CurrencyEnum | null } } | null> | null, selected_shipping_method: { carrier_code: string, method_code: string, price_incl_tax: { value: number | null, currency: CurrencyEnum | null } } | null } | null>, billing_address: { firstname: string, lastname: string, company: string | null, vat_id: string | null, street: Array<string | null>, city: string, postcode: string | null, telephone: string | null, country: { code: string }, region: { region_id: number | null } | null } | null, available_payment_methods: Array<{ code: string, title: string } | null> | null, selected_payment_method: { code: string } | null, itemsV2: { items: Array<
      | { uid: string, quantity: number, product:
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
        , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
      | { uid: string, quantity: number, product:
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
        , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
      | { uid: string, quantity: number, product:
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
        , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
      | { uid: string, quantity: number, product:
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
        , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
      | { uid: string, quantity: number, product:
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
        , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
     | null> } | null, prices: { subtotal_including_tax: { value: number | null, currency: CurrencyEnum | null } | null, grand_total: { value: number | null, currency: CurrencyEnum | null } | null } | null };

export type CheckoutQueryVariables = Exact<{
  cartId: string;
}>;


export type CheckoutQuery = { cart: { email: string | null, id: string, total_quantity: number, shipping_addresses: Array<{ firstname: string, lastname: string, company: string | null, vat_id: string | null, street: Array<string | null>, city: string, postcode: string | null, telephone: string | null, country: { code: string }, region: { region_id: number | null } | null, available_shipping_methods: Array<{ carrier_code: string, carrier_title: string, method_code: string | null, method_title: string | null, available: boolean, price_incl_tax: { value: number | null, currency: CurrencyEnum | null } } | null> | null, selected_shipping_method: { carrier_code: string, method_code: string, price_incl_tax: { value: number | null, currency: CurrencyEnum | null } } | null } | null>, billing_address: { firstname: string, lastname: string, company: string | null, vat_id: string | null, street: Array<string | null>, city: string, postcode: string | null, telephone: string | null, country: { code: string }, region: { region_id: number | null } | null } | null, available_payment_methods: Array<{ code: string, title: string } | null> | null, selected_payment_method: { code: string } | null, itemsV2: { items: Array<
        | { uid: string, quantity: number, product:
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
        | { uid: string, quantity: number, product:
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
        | { uid: string, quantity: number, product:
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
        | { uid: string, quantity: number, product:
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
        | { uid: string, quantity: number, product:
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
          , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
       | null> } | null, prices: { subtotal_including_tax: { value: number | null, currency: CurrencyEnum | null } | null, grand_total: { value: number | null, currency: CurrencyEnum | null } | null } | null } | null };

export type SetCheckoutAddressMutationVariables = Exact<{
  cartId: string;
  email: string;
  shipping: CartAddressInput;
  billing: BillingAddressInput;
}>;


export type SetCheckoutAddressMutation = { setGuestEmailOnCart: { cart: { id: string } } | null, setShippingAddressesOnCart: { cart: { id: string } } | null, setBillingAddressOnCart: { cart: { email: string | null, id: string, total_quantity: number, shipping_addresses: Array<{ firstname: string, lastname: string, company: string | null, vat_id: string | null, street: Array<string | null>, city: string, postcode: string | null, telephone: string | null, country: { code: string }, region: { region_id: number | null } | null, available_shipping_methods: Array<{ carrier_code: string, carrier_title: string, method_code: string | null, method_title: string | null, available: boolean, price_incl_tax: { value: number | null, currency: CurrencyEnum | null } } | null> | null, selected_shipping_method: { carrier_code: string, method_code: string, price_incl_tax: { value: number | null, currency: CurrencyEnum | null } } | null } | null>, billing_address: { firstname: string, lastname: string, company: string | null, vat_id: string | null, street: Array<string | null>, city: string, postcode: string | null, telephone: string | null, country: { code: string }, region: { region_id: number | null } | null } | null, available_payment_methods: Array<{ code: string, title: string } | null> | null, selected_payment_method: { code: string } | null, itemsV2: { items: Array<
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
         | null> } | null, prices: { subtotal_including_tax: { value: number | null, currency: CurrencyEnum | null } | null, grand_total: { value: number | null, currency: CurrencyEnum | null } | null } | null } } | null };

export type SetCustomerCheckoutAddressMutationVariables = Exact<{
  cartId: string;
  shipping: CartAddressInput;
  billing: BillingAddressInput;
}>;


export type SetCustomerCheckoutAddressMutation = { setShippingAddressesOnCart: { cart: { id: string } } | null, setBillingAddressOnCart: { cart: { email: string | null, id: string, total_quantity: number, shipping_addresses: Array<{ firstname: string, lastname: string, company: string | null, vat_id: string | null, street: Array<string | null>, city: string, postcode: string | null, telephone: string | null, country: { code: string }, region: { region_id: number | null } | null, available_shipping_methods: Array<{ carrier_code: string, carrier_title: string, method_code: string | null, method_title: string | null, available: boolean, price_incl_tax: { value: number | null, currency: CurrencyEnum | null } } | null> | null, selected_shipping_method: { carrier_code: string, method_code: string, price_incl_tax: { value: number | null, currency: CurrencyEnum | null } } | null } | null>, billing_address: { firstname: string, lastname: string, company: string | null, vat_id: string | null, street: Array<string | null>, city: string, postcode: string | null, telephone: string | null, country: { code: string }, region: { region_id: number | null } | null } | null, available_payment_methods: Array<{ code: string, title: string } | null> | null, selected_payment_method: { code: string } | null, itemsV2: { items: Array<
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
         | null> } | null, prices: { subtotal_including_tax: { value: number | null, currency: CurrencyEnum | null } | null, grand_total: { value: number | null, currency: CurrencyEnum | null } | null } | null } } | null };

export type SetShippingMethodMutationVariables = Exact<{
  cartId: string;
  carrierCode: string;
  methodCode: string;
}>;


export type SetShippingMethodMutation = { setShippingMethodsOnCart: { cart: { email: string | null, id: string, total_quantity: number, shipping_addresses: Array<{ firstname: string, lastname: string, company: string | null, vat_id: string | null, street: Array<string | null>, city: string, postcode: string | null, telephone: string | null, country: { code: string }, region: { region_id: number | null } | null, available_shipping_methods: Array<{ carrier_code: string, carrier_title: string, method_code: string | null, method_title: string | null, available: boolean, price_incl_tax: { value: number | null, currency: CurrencyEnum | null } } | null> | null, selected_shipping_method: { carrier_code: string, method_code: string, price_incl_tax: { value: number | null, currency: CurrencyEnum | null } } | null } | null>, billing_address: { firstname: string, lastname: string, company: string | null, vat_id: string | null, street: Array<string | null>, city: string, postcode: string | null, telephone: string | null, country: { code: string }, region: { region_id: number | null } | null } | null, available_payment_methods: Array<{ code: string, title: string } | null> | null, selected_payment_method: { code: string } | null, itemsV2: { items: Array<
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
         | null> } | null, prices: { subtotal_including_tax: { value: number | null, currency: CurrencyEnum | null } | null, grand_total: { value: number | null, currency: CurrencyEnum | null } | null } | null } } | null };

export type SetPaymentMethodMutationVariables = Exact<{
  cartId: string;
  code: string;
}>;


export type SetPaymentMethodMutation = { setPaymentMethodOnCart: { cart: { email: string | null, id: string, total_quantity: number, shipping_addresses: Array<{ firstname: string, lastname: string, company: string | null, vat_id: string | null, street: Array<string | null>, city: string, postcode: string | null, telephone: string | null, country: { code: string }, region: { region_id: number | null } | null, available_shipping_methods: Array<{ carrier_code: string, carrier_title: string, method_code: string | null, method_title: string | null, available: boolean, price_incl_tax: { value: number | null, currency: CurrencyEnum | null } } | null> | null, selected_shipping_method: { carrier_code: string, method_code: string, price_incl_tax: { value: number | null, currency: CurrencyEnum | null } } | null } | null>, billing_address: { firstname: string, lastname: string, company: string | null, vat_id: string | null, street: Array<string | null>, city: string, postcode: string | null, telephone: string | null, country: { code: string }, region: { region_id: number | null } | null } | null, available_payment_methods: Array<{ code: string, title: string } | null> | null, selected_payment_method: { code: string } | null, itemsV2: { items: Array<
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
          | { uid: string, quantity: number, product:
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
              | { sku: string | null, name: string | null, url_key: string | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null }
            , prices: { price: { value: number | null, currency: CurrencyEnum | null }, row_total: { value: number | null, currency: CurrencyEnum | null } } | null }
         | null> } | null, prices: { subtotal_including_tax: { value: number | null, currency: CurrencyEnum | null } | null, grand_total: { value: number | null, currency: CurrencyEnum | null } | null } | null } } | null };

export type PlaceOrderMutationVariables = Exact<{
  cartId: string;
}>;


export type PlaceOrderMutation = { placeOrder: { orderV2: { number: string } | null, errors: Array<{ code: PlaceOrderErrorCodes, message: string } | null> } | null };

export type CheckoutCountryQueryVariables = Exact<{
  code: string;
}>;


export type CheckoutCountryQuery = { country: { full_name_locale: string | null, available_regions: Array<{ id: number | null, name: string | null } | null> | null } | null, storeConfig: { countries_with_required_region: string | null } | null };

export type GenerateCustomerTokenMutationVariables = Exact<{
  email: string;
  password: string;
}>;


export type GenerateCustomerTokenMutation = { generateCustomerToken: { token: string | null } | null };

export type RevokeCustomerTokenMutationVariables = Exact<{ [key: string]: never; }>;


export type RevokeCustomerTokenMutation = { revokeCustomerToken: { result: boolean } | null };

export type CreateCustomerMutationVariables = Exact<{
  input: CustomerCreateInput;
}>;


export type CreateCustomerMutation = { createCustomerV2: { customer: { email: string | null } } | null };

export type RequestPasswordResetMutationVariables = Exact<{
  email: string;
}>;


export type RequestPasswordResetMutation = { requestPasswordResetEmail: boolean | null };

export type ResetPasswordMutationVariables = Exact<{
  email: string;
  token: string;
  newPassword: string;
}>;


export type ResetPasswordMutation = { resetPassword: boolean | null };

export type CustomerAddressFieldsFragment = { id: number | null, default_shipping: boolean | null, default_billing: boolean | null, firstname: string | null, lastname: string | null, company: string | null, vat_id: string | null, street: Array<string | null> | null, city: string | null, postcode: string | null, telephone: string | null, country_code: CountryCodeEnum | null, region: { region_id: number | null } | null };

export type CustomerAccountQueryVariables = Exact<{
  ordersPageSize: number;
}>;


export type CustomerAccountQuery = { customer: { firstname: string | null, lastname: string | null, email: string | null, addresses: Array<{ id: number | null, default_shipping: boolean | null, default_billing: boolean | null, firstname: string | null, lastname: string | null, company: string | null, vat_id: string | null, street: Array<string | null> | null, city: string | null, postcode: string | null, telephone: string | null, country_code: CountryCodeEnum | null, region: { region_id: number | null } | null } | null> | null, orders: { total_count: number | null, items: Array<{ number: string, order_date: string, status: string, total: { grand_total: { value: number | null, currency: CurrencyEnum | null } } | null } | null> } | null } | null };

export type CustomerAddressesQueryVariables = Exact<{ [key: string]: never; }>;


export type CustomerAddressesQuery = { customer: { email: string | null, addresses: Array<{ id: number | null, default_shipping: boolean | null, default_billing: boolean | null, firstname: string | null, lastname: string | null, company: string | null, vat_id: string | null, street: Array<string | null> | null, city: string | null, postcode: string | null, telephone: string | null, country_code: CountryCodeEnum | null, region: { region_id: number | null } | null } | null> | null } | null };

export type CustomerCartQueryVariables = Exact<{ [key: string]: never; }>;


export type CustomerCartQuery = { customerCart: { id: string } };

export type MergeCartsMutationVariables = Exact<{
  source: string;
  destination: string;
}>;


export type MergeCartsMutation = { mergeCarts: { id: string } };

export type MenuCategoriesQueryVariables = Exact<{ [key: string]: never; }>;


export type MenuCategoriesQuery = { categories: { items: Array<{ uid: string, children: Array<{ uid: string, name: string | null, url_key: string | null, include_in_menu: number | null, position: number | null, children: Array<{ uid: string, name: string | null, url_key: string | null, include_in_menu: number | null, position: number | null } | null> | null } | null> | null } | null> | null } | null };

export type CategoryCountsQueryVariables = Exact<{ [key: string]: never; }>;


export type CategoryCountsQuery = { categories: { items: Array<{ children: Array<{ url_key: string | null, include_in_menu: number | null, product_count: number | null } | null> | null } | null> | null } | null };

export type PopularCategoriesQueryVariables = Exact<{
  urlKeys?: Array<string | null | undefined> | string | null | undefined;
}>;


export type PopularCategoriesQuery = { categories: { items: Array<{ uid: string, name: string | null, url_key: string | null, image: string | null, product_count: number | null, products: { items: Array<
          | { small_image: { url: string | null, label: string | null } | null }
          | { small_image: { url: string | null, label: string | null } | null }
          | { small_image: { url: string | null, label: string | null } | null }
          | { small_image: { url: string | null, label: string | null } | null }
          | { small_image: { url: string | null, label: string | null } | null }
          | { small_image: { url: string | null, label: string | null } | null }
         | null> | null } | null } | null> | null } | null };

export type CategoryByUrlKeyQueryVariables = Exact<{
  urlKey: string;
}>;


export type CategoryByUrlKeyQuery = { categories: { items: Array<{ uid: string, name: string | null, url_key: string | null, description: string | null, image: string | null, product_count: number | null, meta_title: string | null, meta_description: string | null, meta_keywords: string | null, breadcrumbs: Array<{ category_uid: string, category_name: string | null, category_url_key: string | null } | null> | null } | null> | null } | null };

export type ProductListQueryVariables = Exact<{
  search?: string | null | undefined;
  filter: ProductAttributeFilterInput;
  sort?: ProductAttributeSortInput | null | undefined;
  pageSize?: number | null | undefined;
  currentPage?: number | null | undefined;
}>;


export type ProductListQuery = { products: { total_count: number | null, page_info: { current_page: number | null, page_size: number | null, total_pages: number | null } | null, sort_fields: { default: string | null, options: Array<{ label: string | null, value: string | null } | null> | null } | null, aggregations: Array<{ attribute_code: string, label: string | null, position: number | null, options: Array<{ label: string | null, value: string, count: number | null } | null> | null } | null> | null, items: Array<
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
     | null> | null } | null };

export type CatalogPageQueryVariables = Exact<{
  pageSize: number;
  currentPage: number;
}>;


export type CatalogPageQuery = { products: { total_count: number | null, items: Array<
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
     | null> | null } | null };

export type ProductsByCategoryQueryVariables = Exact<{
  uid: string;
  pageSize?: number | null | undefined;
  currentPage?: number | null | undefined;
}>;


export type ProductsByCategoryQuery = { products: { total_count: number | null, items: Array<
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
     | null> | null } | null };

export type ProductByUrlKeyQueryVariables = Exact<{
  urlKey: string;
}>;


export type ProductByUrlKeyQuery = { products: { items: Array<
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, meta_title: string | null, meta_description: string | null, meta_keyword: string | null, small_image: { url: string | null, label: string | null } | null, media_gallery: Array<
          | { url: string | null, label: string | null, position: number | null, disabled: boolean | null }
          | { url: string | null, label: string | null, position: number | null, disabled: boolean | null }
         | null> | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } }, short_description: { html: string } | null, description: { html: string } | null, categories: Array<{ uid: string, name: string | null, url_key: string | null, level: number | null } | null> | null, related_products: Array<
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
         | null> | null }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, meta_title: string | null, meta_description: string | null, meta_keyword: string | null, small_image: { url: string | null, label: string | null } | null, media_gallery: Array<
          | { url: string | null, label: string | null, position: number | null, disabled: boolean | null }
          | { url: string | null, label: string | null, position: number | null, disabled: boolean | null }
         | null> | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } }, short_description: { html: string } | null, description: { html: string } | null, categories: Array<{ uid: string, name: string | null, url_key: string | null, level: number | null } | null> | null, related_products: Array<
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
         | null> | null }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, meta_title: string | null, meta_description: string | null, meta_keyword: string | null, small_image: { url: string | null, label: string | null } | null, media_gallery: Array<
          | { url: string | null, label: string | null, position: number | null, disabled: boolean | null }
          | { url: string | null, label: string | null, position: number | null, disabled: boolean | null }
         | null> | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } }, short_description: { html: string } | null, description: { html: string } | null, categories: Array<{ uid: string, name: string | null, url_key: string | null, level: number | null } | null> | null, related_products: Array<
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
         | null> | null }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, meta_title: string | null, meta_description: string | null, meta_keyword: string | null, small_image: { url: string | null, label: string | null } | null, media_gallery: Array<
          | { url: string | null, label: string | null, position: number | null, disabled: boolean | null }
          | { url: string | null, label: string | null, position: number | null, disabled: boolean | null }
         | null> | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } }, short_description: { html: string } | null, description: { html: string } | null, categories: Array<{ uid: string, name: string | null, url_key: string | null, level: number | null } | null> | null, related_products: Array<
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
         | null> | null }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, meta_title: string | null, meta_description: string | null, meta_keyword: string | null, small_image: { url: string | null, label: string | null } | null, media_gallery: Array<
          | { url: string | null, label: string | null, position: number | null, disabled: boolean | null }
          | { url: string | null, label: string | null, position: number | null, disabled: boolean | null }
         | null> | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } }, short_description: { html: string } | null, description: { html: string } | null, categories: Array<{ uid: string, name: string | null, url_key: string | null, level: number | null } | null> | null, related_products: Array<
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
         | null> | null }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, meta_title: string | null, meta_description: string | null, meta_keyword: string | null, small_image: { url: string | null, label: string | null } | null, media_gallery: Array<
          | { url: string | null, label: string | null, position: number | null, disabled: boolean | null }
          | { url: string | null, label: string | null, position: number | null, disabled: boolean | null }
         | null> | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } }, short_description: { html: string } | null, description: { html: string } | null, categories: Array<{ uid: string, name: string | null, url_key: string | null, level: number | null } | null> | null, related_products: Array<
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
          | { uid: string, sku: string | null, name: string | null, url_key: string | null, stock_status: ProductStockStatus | null, min_sale_qty: number | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
         | null> | null }
     | null> | null } | null };

export type StoreConfigQueryVariables = Exact<{ [key: string]: never; }>;


export type StoreConfigQuery = { storeConfig: { store_name: string | null, locale: string | null, secure_base_media_url: string | null, cms_home_page: string | null, cms_no_route: string | null, header_logo_src: string | null, logo_alt: string | null, logo_width: number | null, logo_height: number | null, default_title: string | null, title_prefix: string | null, title_suffix: string | null, default_description: string | null, default_keywords: string | null, head_shortcut_icon: string | null } | null };

export type CmsPageMetaQueryVariables = Exact<{
  identifier: string;
}>;


export type CmsPageMetaQuery = { cmsPage: { title: string | null, meta_title: string | null, meta_description: string | null, meta_keywords: string | null } | null };

export type SearchSuggestionsQueryVariables = Exact<{
  search: string;
  pageSize: number;
}>;


export type SearchSuggestionsQuery = { products: { total_count: number | null, items: Array<
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
      | { uid: string, sku: string | null, name: string | null, url_key: string | null, small_image: { url: string | null, label: string | null } | null, price_range: { minimum_price: { final_price: { value: number | null, currency: CurrencyEnum | null } } } }
     | null> | null } | null, categories: { items: Array<{ uid: string, name: string | null, url_key: string | null, include_in_menu: number | null, product_count: number | null } | null> | null } | null };

export type CmsPageQueryVariables = Exact<{
  identifier: string;
}>;


export type CmsPageQuery = { cmsPage: { identifier: string | null, url_key: string | null, title: string | null, content_heading: string | null, content: string | null, meta_title: string | null, meta_description: string | null, meta_keywords: string | null } | null };

export type ExchangeRatesQueryVariables = Exact<{ [key: string]: never; }>;


export type ExchangeRatesQuery = { currency: { base_currency_code: string | null, exchange_rates: Array<{ currency_to: string | null, rate: number | null } | null> | null } | null };

export class TypedDocumentString<TResult, TVariables>
  extends String
  implements DocumentTypeDecoration<TResult, TVariables>
{
  __apiType?: NonNullable<DocumentTypeDecoration<TResult, TVariables>['__apiType']>;
  private value: string;
  public __meta__?: Record<string, any> | undefined;

  constructor(value: string, __meta__?: Record<string, any> | undefined) {
    super(value);
    this.value = value;
    this.__meta__ = __meta__;
  }

  override toString(): string & DocumentTypeDecoration<TResult, TVariables> {
    return this.value;
  }
}
export const CartFieldsFragmentDoc = new TypedDocumentString(`
    fragment CartFields on Cart {
  id
  total_quantity
  itemsV2(pageSize: 100) {
    items {
      uid
      quantity
      product {
        sku
        name
        url_key
        min_sale_qty
        small_image {
          url
          label
        }
      }
      prices {
        price {
          value
          currency
        }
        row_total {
          value
          currency
        }
      }
    }
  }
  shipping_addresses {
    selected_shipping_method {
      price_incl_tax {
        value
        currency
      }
    }
  }
  prices {
    subtotal_including_tax {
      value
      currency
    }
    grand_total {
      value
      currency
    }
  }
}
    `, {"fragmentName":"CartFields"}) as unknown as TypedDocumentString<CartFieldsFragment, unknown>;
export const CheckoutFieldsFragmentDoc = new TypedDocumentString(`
    fragment CheckoutFields on Cart {
  ...CartFields
  email
  shipping_addresses {
    firstname
    lastname
    company
    vat_id
    street
    city
    postcode
    telephone
    country {
      code
    }
    region {
      region_id
    }
    available_shipping_methods {
      carrier_code
      carrier_title
      method_code
      method_title
      available
      price_incl_tax {
        value
        currency
      }
    }
    selected_shipping_method {
      carrier_code
      method_code
    }
  }
  billing_address {
    firstname
    lastname
    company
    vat_id
    street
    city
    postcode
    telephone
    country {
      code
    }
    region {
      region_id
    }
  }
  available_payment_methods {
    code
    title
  }
  selected_payment_method {
    code
  }
}
    fragment CartFields on Cart {
  id
  total_quantity
  itemsV2(pageSize: 100) {
    items {
      uid
      quantity
      product {
        sku
        name
        url_key
        min_sale_qty
        small_image {
          url
          label
        }
      }
      prices {
        price {
          value
          currency
        }
        row_total {
          value
          currency
        }
      }
    }
  }
  shipping_addresses {
    selected_shipping_method {
      price_incl_tax {
        value
        currency
      }
    }
  }
  prices {
    subtotal_including_tax {
      value
      currency
    }
    grand_total {
      value
      currency
    }
  }
}`, {"fragmentName":"CheckoutFields"}) as unknown as TypedDocumentString<CheckoutFieldsFragment, unknown>;
export const CustomerAddressFieldsFragmentDoc = new TypedDocumentString(`
    fragment CustomerAddressFields on CustomerAddress {
  id
  default_shipping
  default_billing
  firstname
  lastname
  company
  vat_id
  street
  city
  postcode
  telephone
  country_code
  region {
    region_id
  }
}
    `, {"fragmentName":"CustomerAddressFields"}) as unknown as TypedDocumentString<CustomerAddressFieldsFragment, unknown>;
export const CreateGuestCartDocument = new TypedDocumentString(`
    mutation CreateGuestCart {
  createGuestCart {
    cart {
      id
    }
  }
}
    `) as unknown as TypedDocumentString<CreateGuestCartMutation, CreateGuestCartMutationVariables>;
export const CartDocument = new TypedDocumentString(`
    query Cart($cartId: String!) {
  cart(cart_id: $cartId) {
    ...CartFields
  }
}
    fragment CartFields on Cart {
  id
  total_quantity
  itemsV2(pageSize: 100) {
    items {
      uid
      quantity
      product {
        sku
        name
        url_key
        min_sale_qty
        small_image {
          url
          label
        }
      }
      prices {
        price {
          value
          currency
        }
        row_total {
          value
          currency
        }
      }
    }
  }
  shipping_addresses {
    selected_shipping_method {
      price_incl_tax {
        value
        currency
      }
    }
  }
  prices {
    subtotal_including_tax {
      value
      currency
    }
    grand_total {
      value
      currency
    }
  }
}`) as unknown as TypedDocumentString<CartQuery, CartQueryVariables>;
export const AddToCartDocument = new TypedDocumentString(`
    mutation AddToCart($cartId: String!, $sku: String!, $quantity: Float!) {
  addProductsToCart(
    cartId: $cartId
    cartItems: [{ sku: $sku, quantity: $quantity }]
  ) {
    cart {
      ...CartFields
    }
    user_errors {
      code
      message
    }
  }
}
    fragment CartFields on Cart {
  id
  total_quantity
  itemsV2(pageSize: 100) {
    items {
      uid
      quantity
      product {
        sku
        name
        url_key
        min_sale_qty
        small_image {
          url
          label
        }
      }
      prices {
        price {
          value
          currency
        }
        row_total {
          value
          currency
        }
      }
    }
  }
  shipping_addresses {
    selected_shipping_method {
      price_incl_tax {
        value
        currency
      }
    }
  }
  prices {
    subtotal_including_tax {
      value
      currency
    }
    grand_total {
      value
      currency
    }
  }
}`) as unknown as TypedDocumentString<AddToCartMutation, AddToCartMutationVariables>;
export const UpdateCartItemDocument = new TypedDocumentString(`
    mutation UpdateCartItem($cartId: String!, $uid: ID!, $quantity: Float!) {
  updateCartItems(
    input: { cart_id: $cartId, cart_items: [{ cart_item_uid: $uid, quantity: $quantity }] }
  ) {
    cart {
      ...CartFields
    }
  }
}
    fragment CartFields on Cart {
  id
  total_quantity
  itemsV2(pageSize: 100) {
    items {
      uid
      quantity
      product {
        sku
        name
        url_key
        min_sale_qty
        small_image {
          url
          label
        }
      }
      prices {
        price {
          value
          currency
        }
        row_total {
          value
          currency
        }
      }
    }
  }
  shipping_addresses {
    selected_shipping_method {
      price_incl_tax {
        value
        currency
      }
    }
  }
  prices {
    subtotal_including_tax {
      value
      currency
    }
    grand_total {
      value
      currency
    }
  }
}`) as unknown as TypedDocumentString<UpdateCartItemMutation, UpdateCartItemMutationVariables>;
export const RemoveCartItemDocument = new TypedDocumentString(`
    mutation RemoveCartItem($cartId: String!, $uid: ID!) {
  removeItemFromCart(input: { cart_id: $cartId, cart_item_uid: $uid }) {
    cart {
      ...CartFields
    }
  }
}
    fragment CartFields on Cart {
  id
  total_quantity
  itemsV2(pageSize: 100) {
    items {
      uid
      quantity
      product {
        sku
        name
        url_key
        min_sale_qty
        small_image {
          url
          label
        }
      }
      prices {
        price {
          value
          currency
        }
        row_total {
          value
          currency
        }
      }
    }
  }
  shipping_addresses {
    selected_shipping_method {
      price_incl_tax {
        value
        currency
      }
    }
  }
  prices {
    subtotal_including_tax {
      value
      currency
    }
    grand_total {
      value
      currency
    }
  }
}`) as unknown as TypedDocumentString<RemoveCartItemMutation, RemoveCartItemMutationVariables>;
export const CheckoutDocument = new TypedDocumentString(`
    query Checkout($cartId: String!) {
  cart(cart_id: $cartId) {
    ...CheckoutFields
  }
}
    fragment CartFields on Cart {
  id
  total_quantity
  itemsV2(pageSize: 100) {
    items {
      uid
      quantity
      product {
        sku
        name
        url_key
        min_sale_qty
        small_image {
          url
          label
        }
      }
      prices {
        price {
          value
          currency
        }
        row_total {
          value
          currency
        }
      }
    }
  }
  shipping_addresses {
    selected_shipping_method {
      price_incl_tax {
        value
        currency
      }
    }
  }
  prices {
    subtotal_including_tax {
      value
      currency
    }
    grand_total {
      value
      currency
    }
  }
}
fragment CheckoutFields on Cart {
  ...CartFields
  email
  shipping_addresses {
    firstname
    lastname
    company
    vat_id
    street
    city
    postcode
    telephone
    country {
      code
    }
    region {
      region_id
    }
    available_shipping_methods {
      carrier_code
      carrier_title
      method_code
      method_title
      available
      price_incl_tax {
        value
        currency
      }
    }
    selected_shipping_method {
      carrier_code
      method_code
    }
  }
  billing_address {
    firstname
    lastname
    company
    vat_id
    street
    city
    postcode
    telephone
    country {
      code
    }
    region {
      region_id
    }
  }
  available_payment_methods {
    code
    title
  }
  selected_payment_method {
    code
  }
}`) as unknown as TypedDocumentString<CheckoutQuery, CheckoutQueryVariables>;
export const SetCheckoutAddressDocument = new TypedDocumentString(`
    mutation SetCheckoutAddress($cartId: String!, $email: String!, $shipping: CartAddressInput!, $billing: BillingAddressInput!) {
  setGuestEmailOnCart(input: { cart_id: $cartId, email: $email }) {
    cart {
      id
    }
  }
  setShippingAddressesOnCart(
    input: { cart_id: $cartId, shipping_addresses: [{ address: $shipping }] }
  ) {
    cart {
      id
    }
  }
  setBillingAddressOnCart(input: { cart_id: $cartId, billing_address: $billing }) {
    cart {
      ...CheckoutFields
    }
  }
}
    fragment CartFields on Cart {
  id
  total_quantity
  itemsV2(pageSize: 100) {
    items {
      uid
      quantity
      product {
        sku
        name
        url_key
        min_sale_qty
        small_image {
          url
          label
        }
      }
      prices {
        price {
          value
          currency
        }
        row_total {
          value
          currency
        }
      }
    }
  }
  shipping_addresses {
    selected_shipping_method {
      price_incl_tax {
        value
        currency
      }
    }
  }
  prices {
    subtotal_including_tax {
      value
      currency
    }
    grand_total {
      value
      currency
    }
  }
}
fragment CheckoutFields on Cart {
  ...CartFields
  email
  shipping_addresses {
    firstname
    lastname
    company
    vat_id
    street
    city
    postcode
    telephone
    country {
      code
    }
    region {
      region_id
    }
    available_shipping_methods {
      carrier_code
      carrier_title
      method_code
      method_title
      available
      price_incl_tax {
        value
        currency
      }
    }
    selected_shipping_method {
      carrier_code
      method_code
    }
  }
  billing_address {
    firstname
    lastname
    company
    vat_id
    street
    city
    postcode
    telephone
    country {
      code
    }
    region {
      region_id
    }
  }
  available_payment_methods {
    code
    title
  }
  selected_payment_method {
    code
  }
}`) as unknown as TypedDocumentString<SetCheckoutAddressMutation, SetCheckoutAddressMutationVariables>;
export const SetCustomerCheckoutAddressDocument = new TypedDocumentString(`
    mutation SetCustomerCheckoutAddress($cartId: String!, $shipping: CartAddressInput!, $billing: BillingAddressInput!) {
  setShippingAddressesOnCart(
    input: { cart_id: $cartId, shipping_addresses: [{ address: $shipping }] }
  ) {
    cart {
      id
    }
  }
  setBillingAddressOnCart(input: { cart_id: $cartId, billing_address: $billing }) {
    cart {
      ...CheckoutFields
    }
  }
}
    fragment CartFields on Cart {
  id
  total_quantity
  itemsV2(pageSize: 100) {
    items {
      uid
      quantity
      product {
        sku
        name
        url_key
        min_sale_qty
        small_image {
          url
          label
        }
      }
      prices {
        price {
          value
          currency
        }
        row_total {
          value
          currency
        }
      }
    }
  }
  shipping_addresses {
    selected_shipping_method {
      price_incl_tax {
        value
        currency
      }
    }
  }
  prices {
    subtotal_including_tax {
      value
      currency
    }
    grand_total {
      value
      currency
    }
  }
}
fragment CheckoutFields on Cart {
  ...CartFields
  email
  shipping_addresses {
    firstname
    lastname
    company
    vat_id
    street
    city
    postcode
    telephone
    country {
      code
    }
    region {
      region_id
    }
    available_shipping_methods {
      carrier_code
      carrier_title
      method_code
      method_title
      available
      price_incl_tax {
        value
        currency
      }
    }
    selected_shipping_method {
      carrier_code
      method_code
    }
  }
  billing_address {
    firstname
    lastname
    company
    vat_id
    street
    city
    postcode
    telephone
    country {
      code
    }
    region {
      region_id
    }
  }
  available_payment_methods {
    code
    title
  }
  selected_payment_method {
    code
  }
}`) as unknown as TypedDocumentString<SetCustomerCheckoutAddressMutation, SetCustomerCheckoutAddressMutationVariables>;
export const SetShippingMethodDocument = new TypedDocumentString(`
    mutation SetShippingMethod($cartId: String!, $carrierCode: String!, $methodCode: String!) {
  setShippingMethodsOnCart(
    input: {
      cart_id: $cartId
      shipping_methods: [{ carrier_code: $carrierCode, method_code: $methodCode }]
    }
  ) {
    cart {
      ...CheckoutFields
    }
  }
}
    fragment CartFields on Cart {
  id
  total_quantity
  itemsV2(pageSize: 100) {
    items {
      uid
      quantity
      product {
        sku
        name
        url_key
        min_sale_qty
        small_image {
          url
          label
        }
      }
      prices {
        price {
          value
          currency
        }
        row_total {
          value
          currency
        }
      }
    }
  }
  shipping_addresses {
    selected_shipping_method {
      price_incl_tax {
        value
        currency
      }
    }
  }
  prices {
    subtotal_including_tax {
      value
      currency
    }
    grand_total {
      value
      currency
    }
  }
}
fragment CheckoutFields on Cart {
  ...CartFields
  email
  shipping_addresses {
    firstname
    lastname
    company
    vat_id
    street
    city
    postcode
    telephone
    country {
      code
    }
    region {
      region_id
    }
    available_shipping_methods {
      carrier_code
      carrier_title
      method_code
      method_title
      available
      price_incl_tax {
        value
        currency
      }
    }
    selected_shipping_method {
      carrier_code
      method_code
    }
  }
  billing_address {
    firstname
    lastname
    company
    vat_id
    street
    city
    postcode
    telephone
    country {
      code
    }
    region {
      region_id
    }
  }
  available_payment_methods {
    code
    title
  }
  selected_payment_method {
    code
  }
}`) as unknown as TypedDocumentString<SetShippingMethodMutation, SetShippingMethodMutationVariables>;
export const SetPaymentMethodDocument = new TypedDocumentString(`
    mutation SetPaymentMethod($cartId: String!, $code: String!) {
  setPaymentMethodOnCart(
    input: { cart_id: $cartId, payment_method: { code: $code } }
  ) {
    cart {
      ...CheckoutFields
    }
  }
}
    fragment CartFields on Cart {
  id
  total_quantity
  itemsV2(pageSize: 100) {
    items {
      uid
      quantity
      product {
        sku
        name
        url_key
        min_sale_qty
        small_image {
          url
          label
        }
      }
      prices {
        price {
          value
          currency
        }
        row_total {
          value
          currency
        }
      }
    }
  }
  shipping_addresses {
    selected_shipping_method {
      price_incl_tax {
        value
        currency
      }
    }
  }
  prices {
    subtotal_including_tax {
      value
      currency
    }
    grand_total {
      value
      currency
    }
  }
}
fragment CheckoutFields on Cart {
  ...CartFields
  email
  shipping_addresses {
    firstname
    lastname
    company
    vat_id
    street
    city
    postcode
    telephone
    country {
      code
    }
    region {
      region_id
    }
    available_shipping_methods {
      carrier_code
      carrier_title
      method_code
      method_title
      available
      price_incl_tax {
        value
        currency
      }
    }
    selected_shipping_method {
      carrier_code
      method_code
    }
  }
  billing_address {
    firstname
    lastname
    company
    vat_id
    street
    city
    postcode
    telephone
    country {
      code
    }
    region {
      region_id
    }
  }
  available_payment_methods {
    code
    title
  }
  selected_payment_method {
    code
  }
}`) as unknown as TypedDocumentString<SetPaymentMethodMutation, SetPaymentMethodMutationVariables>;
export const PlaceOrderDocument = new TypedDocumentString(`
    mutation PlaceOrder($cartId: String!) {
  placeOrder(input: { cart_id: $cartId }) {
    orderV2 {
      number
    }
    errors {
      code
      message
    }
  }
}
    `) as unknown as TypedDocumentString<PlaceOrderMutation, PlaceOrderMutationVariables>;
export const CheckoutCountryDocument = new TypedDocumentString(`
    query CheckoutCountry($code: String!) {
  country(id: $code) {
    full_name_locale
    available_regions {
      id
      name
    }
  }
  storeConfig {
    countries_with_required_region
  }
}
    `) as unknown as TypedDocumentString<CheckoutCountryQuery, CheckoutCountryQueryVariables>;
export const GenerateCustomerTokenDocument = new TypedDocumentString(`
    mutation GenerateCustomerToken($email: String!, $password: String!) {
  generateCustomerToken(email: $email, password: $password) {
    token
  }
}
    `) as unknown as TypedDocumentString<GenerateCustomerTokenMutation, GenerateCustomerTokenMutationVariables>;
export const RevokeCustomerTokenDocument = new TypedDocumentString(`
    mutation RevokeCustomerToken {
  revokeCustomerToken {
    result
  }
}
    `) as unknown as TypedDocumentString<RevokeCustomerTokenMutation, RevokeCustomerTokenMutationVariables>;
export const CreateCustomerDocument = new TypedDocumentString(`
    mutation CreateCustomer($input: CustomerCreateInput!) {
  createCustomerV2(input: $input) {
    customer {
      email
    }
  }
}
    `) as unknown as TypedDocumentString<CreateCustomerMutation, CreateCustomerMutationVariables>;
export const RequestPasswordResetDocument = new TypedDocumentString(`
    mutation RequestPasswordReset($email: String!) {
  requestPasswordResetEmail(email: $email)
}
    `) as unknown as TypedDocumentString<RequestPasswordResetMutation, RequestPasswordResetMutationVariables>;
export const ResetPasswordDocument = new TypedDocumentString(`
    mutation ResetPassword($email: String!, $token: String!, $newPassword: String!) {
  resetPassword(
    email: $email
    resetPasswordToken: $token
    newPassword: $newPassword
  )
}
    `) as unknown as TypedDocumentString<ResetPasswordMutation, ResetPasswordMutationVariables>;
export const CustomerAccountDocument = new TypedDocumentString(`
    query CustomerAccount($ordersPageSize: Int!) {
  customer {
    firstname
    lastname
    email
    addresses {
      ...CustomerAddressFields
    }
    orders(
      pageSize: $ordersPageSize
      sort: { sort_field: CREATED_AT, sort_direction: DESC }
    ) {
      total_count
      items {
        number
        order_date
        status
        total {
          grand_total {
            value
            currency
          }
        }
      }
    }
  }
}
    fragment CustomerAddressFields on CustomerAddress {
  id
  default_shipping
  default_billing
  firstname
  lastname
  company
  vat_id
  street
  city
  postcode
  telephone
  country_code
  region {
    region_id
  }
}`) as unknown as TypedDocumentString<CustomerAccountQuery, CustomerAccountQueryVariables>;
export const CustomerAddressesDocument = new TypedDocumentString(`
    query CustomerAddresses {
  customer {
    email
    addresses {
      ...CustomerAddressFields
    }
  }
}
    fragment CustomerAddressFields on CustomerAddress {
  id
  default_shipping
  default_billing
  firstname
  lastname
  company
  vat_id
  street
  city
  postcode
  telephone
  country_code
  region {
    region_id
  }
}`) as unknown as TypedDocumentString<CustomerAddressesQuery, CustomerAddressesQueryVariables>;
export const CustomerCartDocument = new TypedDocumentString(`
    query CustomerCart {
  customerCart {
    id
  }
}
    `) as unknown as TypedDocumentString<CustomerCartQuery, CustomerCartQueryVariables>;
export const MergeCartsDocument = new TypedDocumentString(`
    mutation MergeCarts($source: String!, $destination: String!) {
  mergeCarts(source_cart_id: $source, destination_cart_id: $destination) {
    id
  }
}
    `) as unknown as TypedDocumentString<MergeCartsMutation, MergeCartsMutationVariables>;
export const MenuCategoriesDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<MenuCategoriesQuery, MenuCategoriesQueryVariables>;
export const CategoryCountsDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<CategoryCountsQuery, CategoryCountsQueryVariables>;
export const PopularCategoriesDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<PopularCategoriesQuery, PopularCategoriesQueryVariables>;
export const CategoryByUrlKeyDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<CategoryByUrlKeyQuery, CategoryByUrlKeyQueryVariables>;
export const ProductListDocument = new TypedDocumentString(`
    query ProductList($search: String, $filter: ProductAttributeFilterInput!, $sort: ProductAttributeSortInput, $pageSize: Int = 40, $currentPage: Int = 1) {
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
    `) as unknown as TypedDocumentString<ProductListQuery, ProductListQueryVariables>;
export const CatalogPageDocument = new TypedDocumentString(`
    query CatalogPage($pageSize: Int!, $currentPage: Int!) {
  products(filter: {  }, pageSize: $pageSize, currentPage: $currentPage) {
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
    `) as unknown as TypedDocumentString<CatalogPageQuery, CatalogPageQueryVariables>;
export const ProductsByCategoryDocument = new TypedDocumentString(`
    query ProductsByCategory($uid: String!, $pageSize: Int = 24, $currentPage: Int = 1) {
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
    `) as unknown as TypedDocumentString<ProductsByCategoryQuery, ProductsByCategoryQueryVariables>;
export const ProductByUrlKeyDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<ProductByUrlKeyQuery, ProductByUrlKeyQueryVariables>;
export const StoreConfigDocument = new TypedDocumentString(`
    query StoreConfig {
  storeConfig {
    store_name
    locale
    secure_base_media_url
    cms_home_page
    cms_no_route
    header_logo_src
    logo_alt
    logo_width
    logo_height
    default_title
    title_prefix
    title_suffix
    default_description
    default_keywords
    head_shortcut_icon
  }
}
    `) as unknown as TypedDocumentString<StoreConfigQuery, StoreConfigQueryVariables>;
export const CmsPageMetaDocument = new TypedDocumentString(`
    query CmsPageMeta($identifier: String!) {
  cmsPage(identifier: $identifier) {
    title
    meta_title
    meta_description
    meta_keywords
  }
}
    `) as unknown as TypedDocumentString<CmsPageMetaQuery, CmsPageMetaQueryVariables>;
export const SearchSuggestionsDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<SearchSuggestionsQuery, SearchSuggestionsQueryVariables>;
export const CmsPageDocument = new TypedDocumentString(`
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
    `) as unknown as TypedDocumentString<CmsPageQuery, CmsPageQueryVariables>;
export const ExchangeRatesDocument = new TypedDocumentString(`
    query ExchangeRates {
  currency {
    base_currency_code
    exchange_rates {
      currency_to
      rate
    }
  }
}
    `) as unknown as TypedDocumentString<ExchangeRatesQuery, ExchangeRatesQueryVariables>;