import type { SubmitEventHandler, ReactNode } from 'react';
import { Button } from 'src/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from 'src/components/ui/dialog';

type AppDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  actionLabel: string;
  actionVariant?: 'default' | 'destructive';
  actionDisabled?: boolean;
  onSubmit: SubmitEventHandler<HTMLFormElement>;
};

export function AppDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
  actionLabel,
  actionVariant = 'default',
  actionDisabled,
  onSubmit,
}: AppDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <form onSubmit={onSubmit}>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            {description && <DialogDescription>{description}</DialogDescription>}
          </DialogHeader>
          {children}
          <DialogFooter>
            <DialogClose asChild>
              <Button variant='ghost' type='button'>
                Cancel
              </Button>
            </DialogClose>
            <Button variant={actionVariant} type='submit' disabled={actionDisabled}>
              {actionLabel}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
