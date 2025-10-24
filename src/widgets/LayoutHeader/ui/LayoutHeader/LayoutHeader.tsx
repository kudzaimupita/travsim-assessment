import { FC } from "react";
import { Logo } from "@/widgets";
import Menu from "../Menu/Menu";
import { LayoutHeaderProps } from "../../model/types";

const LayoutHeader: FC<LayoutHeaderProps> = ({ onCartClick, cartCount }) => {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 lg:px-8">
        <div className="flex items-center gap-8">
          <Logo brandName="TravSim" />
          <Menu
            links={[
              { name: "Catalog", href: "/" },
              { name: "About", href: "/#about" },
            ]}
          />
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-none border border-neutral-300 bg-white px-3 py-2 text-sm font-medium text-neutral-900 shadow-sm transition hover:border-neutral-400"
          onClick={onCartClick}
        >
          <span aria-hidden="true">🛒</span>
          <span>Cart</span>
          <span className="inline-flex min-w-[1.5rem] justify-center border border-neutral-300 px-1 text-xs">
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  );
};

export default LayoutHeader;
