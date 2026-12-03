import Link from "next/link";
import { Bounded } from "./Bounded";
import { linkedInUrl } from "../site";

export const Navigation = () => {
  return (
    <Bounded
      as="nav"
      size="widest"
      noYPadding
      innerClassName="mx-auto flex justify-between py-4"
    >
      <div className="font-sans text-lg font-semibold tracking-tighter text-slate-800">
        <Link href="/">Christian Lebeck</Link>
      </div>

      <div className="flex gap-10">
        <a href={linkedInUrl} target="_blank" rel="noopener noreferrer">
          LinkedIn ↗
        </a>
      </div>
    </Bounded>
  );
};
