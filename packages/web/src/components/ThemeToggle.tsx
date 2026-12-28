import { Button } from 'src/components/ui/button';
import { useTheme } from 'src/hooks/use-theme';
import { Theme } from 'src/lib/constants';
import { cn } from 'src/lib/utils';
import { Sun, Moon } from 'lucide-react';

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className }: ThemeToggleProps) {
  const { theme, toggle } = useTheme();
  return (
    <Button
      type='button'
      variant='ghost'
      size='icon'
      aria-label={theme === Theme.Dark ? 'Use light theme' : 'Use dark theme'}
      onClick={toggle}
      className={cn('text-muted-foreground', className)}
    >
      {theme === Theme.Dark ? <Sun /> : <Moon />}
    </Button>
  );
}
