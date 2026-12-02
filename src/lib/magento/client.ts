import "server-only";
import type { TypedDocumentString } from "@/gql/graphql";

type GraphQLResponse<T> = { data?: T; errors?: { message: string }[] };

export async function magentoFetch<TResult, TVariables>(
  query: TypedDocumentString<TResult, TVariables>,
  variables?: TVariables,
): Promise<TResult> {
  const url = process.env.MAGENTO_GRAPHQL_URL;
  if (!url) throw new Error("Chybí MAGENTO_GRAPHQL_URL v .env.local");

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  if (process.env.MAGENTO_STORE_CODE)
    headers.Store = process.env.MAGENTO_STORE_CODE;

  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({ query: query.toString(), variables }),
  });
  if (!res.ok) throw new Error(`Magento GraphQL HTTP ${res.status}`);

  const json = (await res.json()) as GraphQLResponse<TResult>;
  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join("; "));
  }
  return json.data as TResult;
}
