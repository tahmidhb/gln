import { NextResponse } from 'next/server';
import { createClientServer } from '@/lib/supabase';

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');
  const next = requestUrl.searchParams.get('next') ?? '/account';

  if (code) {
    const supabase = await createClientServer();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) {
      return NextResponse.redirect(`${requestUrl.origin}${next}`);
    }
  }

  // Redirect to account page with error param if something goes wrong
  return NextResponse.redirect(`${requestUrl.origin}/account?error=auth-callback-failed`);
}
