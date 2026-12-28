import type { ProductDto } from '@meal/contracts';
import { useMemo, type ReactNode, type SubmitEvent } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { AppDialog } from 'src/components/dialogs/AppDialog';
import { FormField } from 'src/components/forms/FormField';
import {
  AMOUNT_LABEL,
  ITEM_UNITS,
  NAME_LABEL,
  NAME_MAX_LENGTH,
  NAME_PLACEHOLDER,
  UNITS_LABEL,
  UNITS_MAX_LENGTH,
  UNITS_PLACEHOLDER,
} from 'src/components/forms/constants';
import { FormServerError } from 'src/components/forms/FormServerError';
import { MESSAGES, PANTRY_LABELS } from 'src/features/pantry/constants';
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

  const handleSave = async (values: ProductFormValues) => {
    try {
      await saveProduct.mutateAsync({ productId: product?.id, ...values });
    } catch {
      return false;
    }
    toast.success(
      isEdit
        ? MESSAGES.productUpdated(values.name)
        : MESSAGES.productAdded(values.name),
    );
    return true;
  };

  const handleClose = () => form.reset(defaultValues);

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    const succeeded = await form.handleSubmit(handleSave)(event);
    return succeeded ?? false;
  };

  const serverError = saveProduct.error
    ? getErrorMessage(saveProduct.error, MESSAGES.saveError)
    : null;

  return (
    <AppDialog
      trigger={trigger}
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? PANTRY_LABELS.editProduct : PANTRY_LABELS.addProduct}
      actionLabel={isEdit ? PANTRY_LABELS.saveChanges : PANTRY_LABELS.addProduct}
      actionDisabled={saveProduct.isPending || (isEdit && !form.formState.isDirty)}
      onSubmit={submit}
      onClose={handleClose}
    >
      <div className='flex flex-col gap-4'>
        <FormField
          id='product-name'
          label={NAME_LABEL}
          type='text'
          maxLength={NAME_MAX_LENGTH}
          autoComplete='off'
          placeholder={NAME_PLACEHOLDER}
          error={form.formState.errors.name?.message}
          {...form.register('name')}
        />
        <div className='grid grid-cols-2 gap-3'>
          <FormField
            id='product-amount'
            label={AMOUNT_LABEL}
            type='text'
            inputMode='decimal'
            autoComplete='off'
            error={form.formState.errors.details?.amount?.message}
            {...form.register('details.amount', { valueAsNumber: true })}
          />
          <FormField
            id='product-units'
            label={UNITS_LABEL}
            type='text'
            maxLength={UNITS_MAX_LENGTH}
            autoComplete='off'
            list='product-units-list'
            placeholder={UNITS_PLACEHOLDER}
            error={form.formState.errors.details?.units?.message}
            {...form.register('details.units')}
          />
          <datalist id='product-units-list'>
            {ITEM_UNITS.map((u) => (
              <option key={u} value={u} />
            ))}
          </datalist>
        </div>
      </div>
      <FormServerError message={serverError} />
    </AppDialog>
  );
}
