import { Plus } from 'lucide-react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { toast } from 'sonner';
import { FieldMessage } from 'src/components/forms/FieldMessage';
import { FormField } from 'src/components/forms/FormField';
import { FormServerError } from 'src/components/forms/FormServerError';
import { Button } from 'src/components/ui/button';
import { useAddShoppingListItem } from 'src/features/shopping-list/hooks/use-add-shopping-list-item';
import {
  shoppingListItemFormResolver,
  type ShoppingListFormValues,
} from 'src/features/shopping-list/schemas';
import { getErrorMessage } from 'src/lib/api';

const UNITS = ['g', 'kg', 'ml', 'l', 'pcs', 'bunch'];

export function AddItemForm() {
  const addItem = useAddShoppingListItem();
  const form = useForm<ShoppingListFormValues>({
    resolver: shoppingListItemFormResolver,
    defaultValues: {
      name: '',
      details: { amount: '' as unknown as number, units: '' },
    },
    mode: 'onSubmit',
  });

  const submit: SubmitHandler<ShoppingListFormValues> = (values) => {
    addItem.mutate(values, {
      onSuccess: () => {
        toast.success(`${values.name} added to shopping list`);
        form.reset();
      },
    });
  };

  const serverError = addItem.error
    ? getErrorMessage(addItem.error, 'Could not add the item. Try again.')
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
      <div className='grid grid-cols-[minmax(0,1fr)_110px_110px_auto] items-end gap-3'>
        <FormField
          id='shopping-item-name'
          label='Item'
          type='text'
          maxLength={255}
          autoComplete='off'
          placeholder='e.g. Milk'
          aria-invalid={Boolean(errors.name)}
          {...form.register('name')}
        />
        <FormField
          id='shopping-item-amount'
          label='Amount'
          type='text'
          inputMode='decimal'
          autoComplete='off'
          aria-invalid={Boolean(errors.details?.amount)}
          {...form.register('details.amount', { valueAsNumber: true })}
        />
        <FormField
          id='shopping-item-units'
          label='Units'
          type='text'
          maxLength={50}
          autoComplete='off'
          list='shopping-item-units'
          placeholder='g, ml, pcs'
          aria-invalid={Boolean(errors.details?.units)}
          {...form.register('details.units')}
        />
        <datalist id='shopping-item-units'>
          {UNITS.map((u) => (
            <option key={u} value={u} />
          ))}
        </datalist>
        <Button type='submit' disabled={addItem.isPending} className='min-h-[46px]'>
          <Plus className='size-[18px]' />
          Add
        </Button>
      </div>
      <FieldMessage error={firstError} />
      <FormServerError message={serverError} />
    </form>
  );
}
