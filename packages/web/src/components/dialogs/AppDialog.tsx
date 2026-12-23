import { useState, type ReactNode, type SubmitEvent } from 'react';
import { Button } from 'src/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from 'src/components/ui/dialog';

type AppDialogProps = {
  trigger?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  description?: string;
  children?: ReactNode;
  actionLabel: string;
  actionVariant?: 'default' | 'destructive';
  actionDisabled?: boolean;
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => boolean | Promise<boolean>;
  onClose?: () => void;
};

export function AppDialog({
  trigger,
  open: openProp,
  onOpenChange,
  title,
  description,
  children,
  actionLabel,
  actionVariant = 'default',
  actionDisabled,
  onSubmit,
  onClose
}: AppDialogProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = openProp ?? internalOpen;

  const handleOpenChange = (next: boolean) => {
    if (openProp === undefined) setInternalOpen(next);
    onOpenChange?.(next);
    if (!next) onClose?.();
  };

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const shouldClose = await onSubmit(event);
      if (shouldClose) handleOpenChange(false);
    } catch {
      // the caller renders the error; the dialog stays open
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent>
        <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            {description && <DialogDescription>{description}</DialogDescription>}
          </DialogHeader>
          {children}
          <DialogFooter className='max-sm:[&>button]:flex-1'>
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
