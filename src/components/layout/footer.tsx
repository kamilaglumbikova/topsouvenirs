export function Footer() {
  return (
    <footer className="mt-16 border-t bg-muted/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 text-sm sm:grid-cols-3">
        <div>
          <p className="font-semibold">Shop</p>
          <p className="text-muted-foreground">Headless Magento storefront</p>
        </div>
        <div>
          <p className="font-semibold">Zákaznický servis</p>
          <p className="text-muted-foreground">Doprava a platba, Reklamace</p>
        </div>
        <div>
          <p className="font-semibold">Kontakt</p>
          <p className="text-muted-foreground">info@example.com</p>
        </div>
      </div>
    </footer>
  );
}
