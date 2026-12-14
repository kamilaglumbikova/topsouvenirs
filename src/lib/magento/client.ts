import "server-only";
import type { TypedDocumentString } from "@/gql/graphql";

type GraphQLError = { message: string; extensions?: { category?: string } };
type GraphQLResponse<T> = { data?: T; errors?: GraphQLError[] };

// Chyba z Magenta i s kategoriemi, aby šlo poznat např. "nenalezeno"
export class MagentoError extends Error {
  constructor(readonly errors: GraphQLError[]) {
    super(errors.map((e) => e.message).join("; "));
    this.name = "MagentoError";
  }

  // Magento hlásí neexistující entitu (CMS stránku apod.) jako chybu
  get notFound() {
    return this.errors.every(
      (e) => e.extensions?.category === "graphql-no-such-entity",
    );
  }
}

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
    throw new MagentoError(json.errors);
  }
  return json.data as TResult;
}
