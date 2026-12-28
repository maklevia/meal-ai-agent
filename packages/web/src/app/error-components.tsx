import { useRouter } from '@tanstack/react-router';
import { ROUTES } from 'src/app/nav';
import { UI_LABELS } from 'src/components/constants';
import { ErrorState } from 'src/components/states/ErrorState';
import { getErrorMessage } from 'src/lib/api';

export function RootErrorComponent({
  error,
  reset,
}: {
  error: unknown;
  reset: () => void;
}) {
  const router = useRouter();

  return (
    <ErrorState
      title={UI_LABELS.somethingWentWrong}
      description={getErrorMessage(error, UI_LABELS.unexpectedError)}
      onRetry={() => {
        reset();
        void router.invalidate();
      }}
    />
  );
}

export function RootNotFoundComponent() {
  const router = useRouter();

  return (
    <ErrorState
      title={UI_LABELS.notFoundTitle}
      description={UI_LABELS.notFoundDescription}
      retryLabel={UI_LABELS.goHome}
      onRetry={() => void router.navigate({ to: ROUTES.home })}
    />
  );
}
