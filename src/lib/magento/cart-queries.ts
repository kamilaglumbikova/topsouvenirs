import { graphql } from "@/gql";

// Pole košíku, která chceme po každé operaci zpátky (fragment se do dotazů vloží sám)
export const CartFieldsFragment = graphql(`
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
`);

export const CreateGuestCartMutation = graphql(`
  mutation CreateGuestCart {
    createGuestCart {
      cart {
        id
      }
    }
  }
`);

export const CartQuery = graphql(`
  query Cart($cartId: String!) {
    cart(cart_id: $cartId) {
      ...CartFields
    }
  }
`);

export const AddToCartMutation = graphql(`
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
`);

export const UpdateCartItemMutation = graphql(`
  mutation UpdateCartItem($cartId: String!, $uid: ID!, $quantity: Float!) {
    updateCartItems(
      input: {
        cart_id: $cartId
        cart_items: [{ cart_item_uid: $uid, quantity: $quantity }]
      }
    ) {
      cart {
        ...CartFields
      }
    }
  }
`);

export const RemoveCartItemMutation = graphql(`
  mutation RemoveCartItem($cartId: String!, $uid: ID!) {
    removeItemFromCart(input: { cart_id: $cartId, cart_item_uid: $uid }) {
      cart {
        ...CartFields
      }
    }
  }
`);
