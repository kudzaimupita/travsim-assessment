import { FC } from "react";
import { Link } from "react-router-dom";

const NoMatch: FC = () => {
  return (
    <section className="flex flex-1 items-center justify-center">
      <div className="mx-auto flex max-w-2xl flex-col items-center gap-5 border border-neutral-200 bg-white p-10 text-center shadow-[0_10px_40px_-20px_rgba(15,23,42,0.35)]">
        <span className="text-[11px] uppercase tracking-[0.3em] text-neutral-500">
          Oops! We lost that page.
        </span>
        <h1 className="text-6xl font-black text-neutral-900 md:text-7xl">404</h1>
        <p className="text-sm text-neutral-600 md:text-base">
          The page you were looking for has drifted off the TravSim grid. Let's
          sail back to the catalog and find your next favorite title.
        </p>
        <Link
          className="border border-neutral-900 bg-neutral-900 px-5 py-2 text-xs uppercase tracking-[0.25em] text-white transition hover:bg-neutral-800"
          to="/"
        >
          Return to catalog
        </Link>
      </div>
    </section>
  );
};

export default NoMatch;
