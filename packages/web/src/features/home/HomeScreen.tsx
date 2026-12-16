import { useSession } from 'src/features/auth/hooks/use-session';

export function HomeScreen() {
  const { data: user } = useSession();

  return (
    <section className='space-y-2'>
      <h1 className='text-2xl font-semibold'>
        Welcome{user ? `, ${user.name}` : ''}
      </h1>
      <p className='text-muted-foreground'>
        You are signed in. Chat arrives in the next stage.
      </p>
    </section>
  );
}
