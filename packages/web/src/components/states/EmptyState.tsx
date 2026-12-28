import { type ReactNode } from 'react';
import { Resource } from 'src/components/states/types';
import { StateView } from 'src/components/states/StateView';
import { ASSETS } from 'src/lib/constants';

type EmptyStateProps = {
  resource: Resource;
  action: ReactNode;
};

export function EmptyState({ resource, action }: EmptyStateProps) {
  const description =
    resource === Resource.Pantry
      ? 'Add what you have at home and Meal AI will suggest recipes that use it.'
      : 'Add an item above, or let Meal AI add what a recipe is missing.';

  return (
    <StateView
      media={
        <img
          src={ASSETS.foodCitrus}
          alt=''
          className='size-[136px]'
        />
      }
      title={`Your ${resource} is empty`}
      description={description}
      action={action}
    />
  );
}
