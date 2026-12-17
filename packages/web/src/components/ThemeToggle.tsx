import { Button } from 'src/components/ui/button';
import { useTheme } from 'src/hooks/use-theme';
import { cn } from 'src/lib/utils';
import { Sun, Moon } from 'lucide-react';

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme();
  return (
    <Button
      type='button'
      variant='ghost'
      size='icon'
      aria-label={theme === 'dark' ? 'Use light theme' : 'Use dark theme'}
      onClick={toggle}
      className={cn('text-muted-foreground', className)}
    >
      {theme === 'dark' ? <Sun /> : <Moon />}
    </Button>
  );
}
