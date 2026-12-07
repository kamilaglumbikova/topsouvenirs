import Image from "next/image";
import { getStoreLogo } from "@/lib/magento";
import { cn } from "@/lib/utils";

// Logo z Magenta (Content > Design > Configuration > Header), jinak textové logo
export async function SiteLogo({
  className,
  priority,
}: {
  className?: string;
  priority?: boolean;
}) {
  const logo = await getStoreLogo();
  if (!logo) return <TextLogo />;

  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      priority={priority}
      className={cn("h-10 w-auto md:h-11", className)}
    />
  );
}

// Záložní logo, když v Magentu není nahrané žádné
function TextLogo() {
  return (
    <span className="flex items-center gap-2.5 font-heading text-[19px] font-extrabold tracking-tight whitespace-nowrap sm:text-[22px]">
      <span
        aria-hidden
        className="grid size-9.5 place-items-center rounded-full bg-brand text-[15px] text-white shadow-[inset_0_-6px_0_var(--price)]"
      >
        TS
      </span>
      <span>
        Top<span className="text-price">Souvenirs</span>
      </span>
    </span>
  );
}
