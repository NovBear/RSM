import { Link } from "react-router-dom";

/**
 * Official R.S.M. Roofing Bristol logo, reproduced from the company's own
 * published logo file. Two colourways are generated for light / dark surfaces.
 */
export function Logo({
  dark = false,
  className = "",
  height = 44,
  withLink = true,
}: {
  dark?: boolean;
  className?: string;
  height?: number;
  withLink?: boolean;
}) {
  const img = (
    <img
      src={dark ? "/brand/rsm-logo-light.png" : "/brand/rsm-logo.png"}
      alt="R.S.M. Roofing Bristol"
      width={1073}
      height={336}
      style={{ height, width: "auto" }}
      className={`${className} select-none`}
      decoding="async"
    />
  );
  if (!withLink) return img;
  return (
    <Link to="/" aria-label="R.S.M. Roofing Bristol — home" className="inline-flex shrink-0 items-center">
      {img}
    </Link>
  );
}
