import clsx from "clsx";
import ViewportReveal from "../ViewportReveal";

export default function ItemLayout({ children, className, delay = 0 }) {
  return <ViewportReveal delay={delay} wave className={clsx("custom-bg p-6 sm:p-8 rounded-xl flex items-center justify-center space-y-8", className)}>{children}</ViewportReveal>;
}
