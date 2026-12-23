import { type ReactNode } from 'react';
import { StateView } from 'src/components/states/StateView';

type EmptyStateProps = {
  resource: 'pantry' | 'shopping list';
  action: ReactNode;
};

export function EmptyState({ resource, action }: EmptyStateProps) {
  const description =
    resource === 'pantry'
      ? 'Add what you have at home and Meal AI will suggest recipes that use it.'
      : 'Add an item above, or let Meal AI add what a recipe is missing.';

  return (
    <StateView
      media={
        <img src='assets/food-citrus.svg' alt='' className='size-[136px]' />
      }
      title={`Your ${resource} is empty`}
      description={description}
      action={action}
    />
  );
}
