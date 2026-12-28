import { Link } from '@tanstack/react-router';
import { ROUTES } from 'src/app/nav';
import { UI_LABELS } from 'src/components/constants';
import { Resource } from 'src/components/states/types';
import { StateView } from 'src/components/states/StateView';
import { Button } from 'src/components/ui/button';
import { ASSETS } from 'src/lib/constants';

type FamilyGateProps = { resource: Resource };

export function FamilyGate({ resource }: FamilyGateProps) {
  return (
    <StateView
      media={
        <img src={ASSETS.foodBread} alt='' className='size-[136px]' />
      }
      title={`A ${resource} belongs to a family`}
      description="Create a family to start one, even if it's just you. Joining someone else's? Open the invitation link they sent you."
      action={
        <Button asChild>
          <Link to={ROUTES.profile}>{UI_LABELS.createFamily}</Link>
        </Button>
      }
    />
  );
}
