import { FarmMark } from "./logo";
export function BrandLoader({ label = "Preparing your farm experience" }: { label?: string }) {
  return <div className="brand-loader" role="status" aria-live="polite"><div className="loader-orbit"><span/><span/><span/><FarmMark/></div><strong>YASIN FARMS</strong><small>{label}</small><i>Growing · Caring · Supplying</i></div>;
}
