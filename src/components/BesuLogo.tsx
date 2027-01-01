interface BesuLogoProps {
  dark?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function BesuLogo({ dark = false, size = 'md' }: BesuLogoProps) {
  const dims = {
    sm: { icon: 'h-6 w-6', text: 'text-[15px] tracking-[0.22em]', gap: 'gap-2' },
    md: { icon: 'h-7 w-7', text: 'text-[18px] tracking-[0.24em]', gap: 'gap-2.5' },
    lg: { icon: 'h-10 w-10', text: 'text-[24px] tracking-[0.26em]', gap: 'gap-3' },
  }[size];

  return (
    <span
      className={`font-display inline-flex items-center select-none ${dims.gap}`}
      aria-label="ECR"
    >
      <img
        src={dark ? '/ecr-logo-white.png' : '/ecr-logo-black.png'}
        alt="ECR logo"
        className={`${dims.icon} shrink-0 object-contain`}
      />
      <span
        className={`font-bold uppercase ${dims.text} ${
          dark ? 'text-[#F5F5F7]' : 'text-[#111114]'
        }`}
      >
        ECR
      </span>
    </span>
  );
}
