import AuthForm from '@/components/AuthForm';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string }>;
}) {
  const { from } = await searchParams;
  return <AuthForm mode="login" from={from} />;
}
