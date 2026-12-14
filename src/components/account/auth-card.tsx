// Úzký rámeček pro přihlášení, registraci a obnovu hesla
export function AuthCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-md px-4 py-10">
      <div className="rounded-2xl border bg-card p-6 sm:p-8">
        <h1 className="mb-6 text-2xl font-extrabold">{title}</h1>
        {children}
      </div>
    </div>
  );
}

export function AuthSkeleton() {
  return (
    <div className="mx-auto w-full max-w-md animate-pulse px-4 py-10">
      <div className="h-80 rounded-2xl bg-muted" />
    </div>
  );
}
