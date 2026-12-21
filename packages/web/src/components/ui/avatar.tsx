import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from 'cn';

const avatarVariants = cva(
  'grid size-9 flex-none select-none place-items-center rounded-full text-sm font-bold',
  {
    variants: {
      variant: {
        default: 'bg-primary-soft text-primary-ink',
        have: 'bg-have-soft text-have',
        neutral: 'bg-muted text-foreground',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

type AvatarProps = React.ComponentProps<'span'> &
  VariantProps<typeof avatarVariants> & {
    name: string;
  };

export function Avatar({ name, variant, className, ...props }: AvatarProps) {
  const initial = name.trim().charAt(0).toUpperCase() || '♥';

  return (
    <span
      aria-hidden='true'
      data-slot='avatar'
      className={cn(avatarVariants({ variant }), className)}
      {...props}
    >
      {initial}
    </span>
  );
}
