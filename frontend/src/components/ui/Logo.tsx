import { company } from '../../data/company';

/**
 * The official Viyal logo, unmodified. The source file is a white wordmark,
 * so on the light theme it is rendered dark via the `--logo-filter` token.
 */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <img
      className={`logo ${className}`}
      src={company.logo}
      alt={company.name}
      width={576}
      height={211}
      decoding="async"
    />
  );
}
