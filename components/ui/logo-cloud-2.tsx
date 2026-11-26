import { PlusIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type Logo = { src: string; alt: string; width?: number; height?: number };

export function LogoCloud({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("relative grid grid-cols-2 border-x border-line md:grid-cols-4", className)}
      {...props}
    >
      <div className="pointer-events-none absolute -top-px left-1/2 w-screen -translate-x-1/2 border-t border-line" />

      <LogoCard
        className="relative border-b border-r border-line bg-surface"
        logo={{ src: "https://cdn.21st.dev/assets/mirror/bd/bdf5f3ae72bcfda892a686c03b7932985c694e9a9828643c980601bbc9e53cb4.svg", alt: "Nvidia Logo" }}
      >
        <PlusIcon className="absolute -bottom-[12.5px] -right-[12.5px] z-10 size-6 text-muted" strokeWidth={1} />
      </LogoCard>

      <LogoCard
        className="border-b border-line md:border-r"
        logo={{ src: "https://cdn.21st.dev/assets/mirror/31/319eeae853dd1af99d442b6c16b6c38dc52a66a719f8e502c65f85d26255cbd3.svg", alt: "Supabase Logo" }}
      />

      <LogoCard
        className="relative border-b border-r border-line md:bg-surface"
        logo={{ src: "https://cdn.21st.dev/assets/mirror/90/90f01a9537335666282ae5acc80bd4305f86d085a92d60904c3aa3ccc4414570.svg", alt: "GitHub Logo" }}
      >
        <PlusIcon className="absolute -bottom-[12.5px] -right-[12.5px] z-10 size-6 text-muted" strokeWidth={1} />
        <PlusIcon className="absolute -bottom-[12.5px] -left-[12.5px] z-10 hidden size-6 text-muted md:block" strokeWidth={1} />
      </LogoCard>

      <LogoCard
        className="relative border-b border-line bg-surface md:bg-transparent"
        logo={{ src: "https://cdn.21st.dev/assets/mirror/2b/2bcdd4124223e3bf8e66bc08ce0ac32a6cc42ffe3584bbecfd377847176a188d.svg", alt: "OpenAI Logo" }}
      />

      <LogoCard
        className="relative border-b border-r border-line bg-surface md:border-b-0 md:bg-transparent"
        logo={{ src: "https://cdn.21st.dev/assets/mirror/fc/fc7b090ebcfc468d24a1dc482b2db1fcbfd99ca14568552a30ce553d6dda7fcb.svg", alt: "Turso Logo" }}
      >
        <PlusIcon className="absolute -bottom-[12.5px] -right-[12.5px] z-10 size-6 text-muted md:hidden" strokeWidth={1} />
      </LogoCard>

      <LogoCard
        className="border-b border-line md:border-b-0 md:border-r md:bg-surface"
        logo={{ src: "https://cdn.21st.dev/assets/mirror/96/96517bce3574d648280ff639d01d9889f354b488b3f826db5df746d730232a0c.svg", alt: "Clerk Logo" }}
      />

      <LogoCard
        className="border-r border-line"
        logo={{ src: "https://cdn.21st.dev/assets/mirror/e8/e8514b1206f79e1abdafcc1d2632393cc7cfbcbbe25426ac5143b17b184b56b8.svg", alt: "Claude AI Logo" }}
      />

      <LogoCard
        className="bg-surface"
        logo={{ src: "https://cdn.21st.dev/assets/mirror/56/5624b7c243ac8d60e848fb5ea222ec932c1600df54a2762238b37498372fb0c8.svg", alt: "Vercel Logo" }}
      />

      <div className="pointer-events-none absolute -bottom-px left-1/2 w-screen -translate-x-1/2 border-b border-line" />
    </div>
  );
}

function LogoCard({
  logo,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & { logo: Logo }) {
  return (
    <div className={cn("flex items-center justify-center px-4 py-8 md:p-8", className)} {...props}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt={logo.alt}
        src={logo.src}
        width={logo.width}
        height={logo.height}
        className="pointer-events-none h-4 select-none opacity-70 brightness-0 invert transition-opacity duration-300 hover:opacity-100 md:h-5"
      />
      {children}
    </div>
  );
}