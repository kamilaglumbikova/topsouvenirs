import { graphql } from "@/gql";

// Zákaznický účet: přihlášení, registrace, heslo, přehled účtu

export const GenerateCustomerTokenMutation = graphql(`
  mutation GenerateCustomerToken($email: String!, $password: String!) {
    generateCustomerToken(email: $email, password: $password) {
      token
    }
  }
`);

export const RevokeCustomerTokenMutation = graphql(`
  mutation RevokeCustomerToken {
    revokeCustomerToken {
      result
    }
  }
`);

export const CreateCustomerMutation = graphql(`
  mutation CreateCustomer($input: CustomerCreateInput!) {
    createCustomerV2(input: $input) {
      customer {
        email
      }
    }
  }
`);

export const RequestPasswordResetMutation = graphql(`
  mutation RequestPasswordReset($email: String!) {
    requestPasswordResetEmail(email: $email)
  }
`);

export const ResetPasswordMutation = graphql(`
  mutation ResetPassword(
    $email: String!
    $token: String!
    $newPassword: String!
  ) {
    resetPassword(
      email: $email
      resetPasswordToken: $token
      newPassword: $newPassword
    )
  }
`);

export const CustomerAddressFieldsFragment = graphql(`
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
`);

export const CustomerAccountQuery = graphql(`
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
`);

// Pro pokladnu: výchozí adresy k předvyplnění formuláře
export const CustomerAddressesQuery = graphql(`
  query CustomerAddresses {
    customer {
      email
      addresses {
        ...CustomerAddressFields
      }
    }
  }
`);

// Košík přihlášeného zákazníka (Magento ho založí, když žádný nemá)
export const CustomerCartQuery = graphql(`
  query CustomerCart {
    customerCart {
      id
    }
  }
`);

// Po přihlášení: obsah košíku z doby před přihlášením přesune do zákaznického
export const MergeCartsMutation = graphql(`
  mutation MergeCarts($source: String!, $destination: String!) {
    mergeCarts(source_cart_id: $source, destination_cart_id: $destination) {
      id
    }
  }
`);
