interface LogoProps {
  size?: number;
  radius?: number;
  className?: string;
}

/** Official ZILL symbol (zill-favicon.svg from the brand sheet). */
export function Logo({ size = 40, radius, className }: LogoProps) {
  return (
    <img
      src="/logo.svg"
      alt="ZILL"
      width={size}
      height={size}
      className={className ? `logo ${className}` : 'logo'}
      style={{ width: size, height: size, borderRadius: radius ?? Math.round(size * 0.22) }}
    />
  );
}
