import { Link } from '@tanstack/react-router';
import { Button } from 'src/components/ui/button';
import { StateView } from 'src/components/states/StateView';

type FamilyGateProps = { resource: 'pantry' | 'shopping list' };

export function FamilyGate({ resource }: FamilyGateProps) {
  return (
    <StateView
      media={<img src='/assets/food-bread.svg' alt='' className='size-[136px]' />}
      title={`A ${resource} belongs to a family`}
      description="Create a family to start one, even if it's just you. Joining someone else's? Open the invitation link they sent you."
      action={
        <Button asChild>
          <Link to='/profile'>Create a family</Link>
        </Button>
      }
    />
  );
}
