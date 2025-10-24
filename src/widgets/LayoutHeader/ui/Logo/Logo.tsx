import { FC } from "react";
import { Link } from "react-router-dom";
import { LogoProps } from "@/widgets/LayoutHeader/model/types";

const Logo: FC<LogoProps> = ({ brandName, tagline }) => {
  return (
    <Link
      to="/"
      className="text-lg font-semibold uppercase tracking-[0.3em] text-neutral-900 no-underline"
    >
      {brandName}
      {tagline && (
        <span className="ml-2 text-xs font-normal tracking-[0.4em] text-neutral-500">
          {tagline}
        </span>
      )}
    </Link>
  );
};

export default Logo;
