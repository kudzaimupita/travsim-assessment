import { FC } from "react";
import { Link } from "react-router-dom";
import { MenuProps } from "../../model/types";

const Menu: FC<MenuProps> = ({ links, onNavigate }) => {
  return (
    <nav className="hidden items-center gap-5 text-sm font-medium text-neutral-600 lg:flex">
      {links.map((link) => (
        <Link
          key={link.name}
          to={link.href}
          onClick={() => onNavigate?.(link.href)}
          className="uppercase tracking-[0.2em] transition hover:text-neutral-900"
        >
          {link.name}
        </Link>
      ))}
    </nav>
  );
};

export default Menu;
