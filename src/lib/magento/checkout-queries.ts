import { graphql } from "@/gql";

// Stav pokladny, který chceme zpátky po každém kroku
export const CheckoutFieldsFragment = graphql(`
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
`);

export const CheckoutQuery = graphql(`
  query Checkout($cartId: String!) {
    cart(cart_id: $cartId) {
      ...CheckoutFields
    }
  }
`);

// E-mail i obě adresy najednou (GraphQL mutace v jednom dotazu běží postupně)
export const SetCheckoutAddressMutation = graphql(`
  mutation SetCheckoutAddress(
    $cartId: String!
    $email: String!
    $shipping: CartAddressInput!
    $billing: BillingAddressInput!
  ) {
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
    setBillingAddressOnCart(
      input: { cart_id: $cartId, billing_address: $billing }
    ) {
      cart {
        ...CheckoutFields
      }
    }
  }
`);

// Totéž pro přihlášeného zákazníka: e-mail má košík z účtu
// (setGuestEmailOnCart by Magento přihlášenému odmítlo)
export const SetCustomerCheckoutAddressMutation = graphql(`
  mutation SetCustomerCheckoutAddress(
    $cartId: String!
    $shipping: CartAddressInput!
    $billing: BillingAddressInput!
  ) {
    setShippingAddressesOnCart(
      input: { cart_id: $cartId, shipping_addresses: [{ address: $shipping }] }
    ) {
      cart {
        id
      }
    }
    setBillingAddressOnCart(
      input: { cart_id: $cartId, billing_address: $billing }
    ) {
      cart {
        ...CheckoutFields
      }
    }
  }
`);

export const SetShippingMethodMutation = graphql(`
  mutation SetShippingMethod(
    $cartId: String!
    $carrierCode: String!
    $methodCode: String!
  ) {
    setShippingMethodsOnCart(
      input: {
        cart_id: $cartId
        shipping_methods: [
          { carrier_code: $carrierCode, method_code: $methodCode }
        ]
      }
    ) {
      cart {
        ...CheckoutFields
      }
    }
  }
`);

export const SetPaymentMethodMutation = graphql(`
  mutation SetPaymentMethod($cartId: String!, $code: String!) {
    setPaymentMethodOnCart(
      input: { cart_id: $cartId, payment_method: { code: $code } }
    ) {
      cart {
        ...CheckoutFields
      }
    }
  }
`);

export const PlaceOrderMutation = graphql(`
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
`);

export const CheckoutCountryQuery = graphql(`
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
`);
