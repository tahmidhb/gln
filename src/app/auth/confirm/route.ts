import { type EmailOtpType } from '@supabase/supabase-js';
import { type NextRequest, NextResponse } from 'next/server';
import { createClientServer } from '@/lib/supabase';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const token_hash = searchParams.get('token_hash');
  const type = searchParams.get('type') as EmailOtpType | null;
  const next = searchParams.get('next') ?? '/account';

  if (token_hash && type) {
    const supabase = await createClientServer();

    const { error } = await supabase.auth.verifyOtp({
      type,
      token_hash,
    });

    if (!error) {
      // Redirect user to the specified redirect page
      return NextResponse.redirect(new URL(next, request.url));
    }
  }

  // Redirect to account page with error param if verification fails
  return NextResponse.redirect(new URL('/account?error=verification-failed', request.url));
}
