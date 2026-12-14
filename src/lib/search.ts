// Sdílené mezi serverem a prohlížečem (našeptávač)

// Magento hledá až od 3 znaků (kratší výraz u kategorií končí chybou)
export const SEARCH_MIN_LENGTH = 3;

export type SearchSuggestions = {
  query: string;
  total: number;
  products: {
    uid: string;
    sku: string;
    name: string;
    url_key: string;
    image?: string;
    price: { value: number; currency: string };
  }[];
  categories: { uid: string; name: string; url_key: string }[];
};

// Rozdělí text na části a označí ty, které odpovídají hledanému výrazu
// (bez ohledu na velikost písmen a diakritiku: "cesky" najde "Český")
export function highlight(text: string, query: string) {
  const fold = (s: string) =>
    s
      .normalize("NFD")
      .replace(/\p{Diacritic}/gu, "")
      .toLowerCase();
  // Skládání znaků po jednom, aby indexy odpovídaly původnímu textu
  const folded = [...text].map(fold);
  const haystack = folded.join("");
  const words = fold(query)
    .split(/\s+/)
    .filter((w) => w.length > 1);

  const marks = new Array<boolean>(text.length).fill(false);
  for (const word of words) {
    let i = haystack.indexOf(word);
    while (i !== -1) {
      marks.fill(true, i, i + word.length);
      i = haystack.indexOf(word, i + word.length);
    }
  }
  // fold() může ze znaku udělat jiný počet znaků (vzácné); pak nezvýrazňujeme
  if (haystack.length !== text.length) return [{ text, match: false }];

  const parts: { text: string; match: boolean }[] = [];
  for (let i = 0; i < text.length; i++) {
    const last = parts.at(-1);
    if (last && last.match === marks[i]) last.text += text[i];
    else parts.push({ text: text[i], match: marks[i] });
  }
  return parts;
}
