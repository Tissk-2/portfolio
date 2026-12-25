import Link from "next/link";

interface RollLinkProps {
  href: string;
  label: string;
  className?: string;
  ariaCurrent?: "page" | undefined;
  external?: boolean;
  cue?: string;
  onClick?: () => void;
}

export function RollLink({
  href,
  label,
  className = "",
  ariaCurrent,
  external,
  cue,
  onClick,
}: RollLinkProps) {
  const classes = `roll${className ? ` ${className}` : ""}`;
  const inner = (
    <span className="roll__clip" data-label={label}>
      <span className="roll__face">{label}</span>
    </span>
  );

  if (external || href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a
        href={href}
        className={classes}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        onClick={onClick}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link
      href={href}
      prefetch={false}
      className={classes}
      aria-current={ariaCurrent}
      data-cue={cue ?? label}
      onClick={onClick}
    >
      {inner}
    </Link>
  );
}
