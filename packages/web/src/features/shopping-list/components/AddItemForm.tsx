import { Plus } from 'lucide-react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { toast } from 'sonner';
import { FieldMessage } from 'src/components/forms/FieldMessage';
import { FormField } from 'src/components/forms/FormField';
import {
  AMOUNT_LABEL,
  ITEM_LABEL,
  ITEM_UNITS,
  NAME_MAX_LENGTH,
  NAME_PLACEHOLDER,
  UNITS_LABEL,
  UNITS_MAX_LENGTH,
  UNITS_PLACEHOLDER,
} from 'src/components/forms/constants';
import { FormServerError } from 'src/components/forms/FormServerError';
import { Button } from 'src/components/ui/button';
import {
  MESSAGES,
  SHOPPING_LIST_LABELS,
} from 'src/features/shopping-list/constants';
import { useAddShoppingListItem } from 'src/features/shopping-list/hooks/use-add-shopping-list-item';
import {
  shoppingListItemFormResolver,
  type ShoppingListFormValues,
} from 'src/features/shopping-list/schemas';
import { getErrorMessage } from 'src/lib/api';

export function AddItemForm() {
  const addItem = useAddShoppingListItem({ silentError: true });
  const form = useForm<ShoppingListFormValues>({
    resolver: shoppingListItemFormResolver,
    defaultValues: {
      name: '',
      details: { amount: '' as unknown as number, units: '' },
    },
    mode: 'onSubmit',
  });

  const handleItemAdded = (_result: void, values: ShoppingListFormValues) => {
    toast.success(MESSAGES.addedToShoppingList(values.name));
    form.reset();
  };

  const submit: SubmitHandler<ShoppingListFormValues> = (values) => {
    addItem.mutate(values, { onSuccess: handleItemAdded });
  };

  const serverError = addItem.error
    ? getErrorMessage(addItem.error, MESSAGES.addError)
    : null;

  const { errors } = form.formState;
  const firstError =
    errors.name?.message ??
    errors.details?.amount?.message ??
    errors.details?.units?.message;

  return (
    <form
      onSubmit={form.handleSubmit(submit)}
      noValidate
      className='flex flex-col gap-3'
    >
      <div className='grid grid-cols-[minmax(0,1fr)_120px_120px_auto] items-end gap-3'>
        <FormField
          id='shopping-item-name'
          label={ITEM_LABEL}
          type='text'
          maxLength={NAME_MAX_LENGTH}
          autoComplete='off'
          placeholder={NAME_PLACEHOLDER}
          aria-invalid={Boolean(errors.name)}
          {...form.register('name')}
        />
        <FormField
          id='shopping-item-amount'
          label={AMOUNT_LABEL}
          type='text'
          inputMode='decimal'
          autoComplete='off'
          aria-invalid={Boolean(errors.details?.amount)}
          {...form.register('details.amount', { valueAsNumber: true })}
        />
        <FormField
          id='shopping-item-units'
          label={UNITS_LABEL}
          type='text'
          maxLength={UNITS_MAX_LENGTH}
          autoComplete='off'
          list='shopping-item-units-list'
          placeholder={UNITS_PLACEHOLDER}
          aria-invalid={Boolean(errors.details?.units)}
          {...form.register('details.units')}
        />
        <datalist id='shopping-item-units-list'>
          {ITEM_UNITS.map((u) => (
            <option key={u} value={u} />
          ))}
        </datalist>
        <Button type='submit' disabled={addItem.isPending} className='min-h-[46px]'>
          <Plus className='size-[18px]' />
          {SHOPPING_LIST_LABELS.add}
        </Button>
      </div>
      <FieldMessage error={firstError} />
      <FormServerError message={serverError} />
    </form>
  );
}
