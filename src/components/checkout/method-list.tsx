// Výběr dopravy nebo platby: řádky s přepínačem
export function MethodList({
  name,
  legend,
  options,
  value,
  onChange,
  emptyText,
}: {
  name: string;
  legend: string;
  options: { id: string; title: string; note?: string }[];
  value?: string;
  onChange: (id: string) => void;
  emptyText: string;
}) {
  return (
    <fieldset>
      <legend className="mb-3 font-heading font-semibold">{legend}</legend>
      {options.length === 0 && (
        <p className="text-sm text-destructive">{emptyText}</p>
      )}
      <div className="space-y-2">
        {options.map((o) => (
          <label
            key={o.id}
            className="flex cursor-pointer items-center gap-3 rounded-[10px] border p-4 text-sm transition-colors hover:border-brand has-checked:border-brand has-checked:bg-brand-soft has-focus-visible:ring-2 has-focus-visible:ring-brand/30"
          >
            <input
              type="radio"
              name={name}
              checked={o.id === value}
              onChange={() => onChange(o.id)}
              className="size-4 shrink-0 accent-brand"
            />
            <span className="min-w-0 flex-1 font-medium">{o.title}</span>
            {o.note && <span className="font-semibold">{o.note}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
