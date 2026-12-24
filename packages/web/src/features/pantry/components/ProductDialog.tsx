import type { ProductDto } from '@meal/contracts';
import { useMemo, type ReactNode, type SubmitEvent } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { AppDialog } from 'src/components/dialogs/AppDialog';
import { FormField } from 'src/components/forms/FormField';
import { FormServerError } from 'src/components/forms/FormServerError';
import { useSaveProduct } from 'src/features/pantry/hooks/use-save-product';
import {
  productFormResolver,
  type ProductFormValues,
} from 'src/features/pantry/schemas';
import { getErrorMessage } from 'src/lib/api';

type ProductDialogProps = {
  trigger?: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  product?: ProductDto;
  initialName?: string;
};

export function ProductDialog({
  trigger,
  open,
  onOpenChange,
  product,
  initialName = '',
}: ProductDialogProps) {
  const saveProduct = useSaveProduct();
  const isEdit = !!product;

  const defaultValues: ProductFormValues = useMemo(
    () => ({
      name: product?.name ?? initialName,
      details: {
        amount: product?.details.amount ?? ('' as unknown as number),
        units: product?.details.units ?? '',
      },
    }),
    [product, initialName],
  );

  const form = useForm<ProductFormValues>({
    resolver: productFormResolver,
    defaultValues,
    values: defaultValues,
    mode: 'onSubmit',
    shouldUnregister: true,
  });

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    let succeeded = false;
    await form.handleSubmit(async (values) => {
      succeeded = await saveProduct
        .mutateAsync({ productId: product?.id, ...values })
        .then(() => {
          toast.success(
            isEdit ? `${values.name} updated` : `${values.name} added`,
          );
          return true;
        }, () => false);
    })(event);
    return succeeded;
  };

  const serverError = saveProduct.error
    ? getErrorMessage(saveProduct.error, 'Could not save the product. Try again.')
    : null;

  return (
    <AppDialog
      trigger={trigger}
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? 'Edit product' : 'Add product'}
      actionLabel={isEdit ? 'Save changes' : 'Add product'}
      actionDisabled={saveProduct.isPending || (isEdit && !form.formState.isDirty)}
      onSubmit={submit}
      onClose={() => form.reset(defaultValues)}
    >
      <div className='flex flex-col gap-4'>
        <FormField
          id='product-name'
          label='Name'
          type='text'
          maxLength={255}
          autoComplete='off'
          placeholder='e.g. Milk'
          error={form.formState.errors.name?.message}
          {...form.register('name')}
        />
        <div className='grid grid-cols-2 gap-3'>
          <FormField
            id='product-amount'
            label='Amount'
            type='text'
            inputMode='decimal'
            autoComplete='off'
            error={form.formState.errors.details?.amount?.message}
            {...form.register('details.amount', { valueAsNumber: true })}
          />
          <FormField
            id='product-units'
            label='Units'
            type='text'
            maxLength={50}
            autoComplete='off'
            list='product-units-list'
            placeholder='g, ml, pcs'
            error={form.formState.errors.details?.units?.message}
            {...form.register('details.units')}
          />
          <datalist id='product-units-list'>
            {['g', 'kg', 'ml', 'l', 'pcs', 'bunch'].map((u) => (
              <option key={u} value={u} />
            ))}
          </datalist>
        </div>
      </div>
      <FormServerError message={serverError} />
    </AppDialog>
  );
}
