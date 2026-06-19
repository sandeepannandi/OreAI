import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { supabaseAdmin } from '@/utils/supabase/admin'
import disposableDomains from 'disposable-email-domains'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/brand'

  // 1. IP-Based Signup Throttling (3 per day)
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';
  const oneDayAgo = new Date(Date.now() - 86400000).toISOString();
  
  const { count: signupCount } = await supabaseAdmin
    .from('signup_attempts')
    .select('*', { count: 'exact', head: true })
    .eq('ip_address', ip)
    .gte('created_at', oneDayAgo);

  if (signupCount !== null && signupCount >= 3) {
    console.warn(`Rate limit exceeded for IP: ${ip}`);
    return NextResponse.redirect(new URL(`/auth/auth-code-error?error=${encodeURIComponent('Too many accounts created from this IP. Please try again later.')}`, origin))
  }

  if (code) {
    const supabase = await createClient()
    const { error, data } = await supabase.auth.exchangeCodeForSession(code)
    
    if (!error && data?.user) {
      const user = data.user;
      const email = user.email || '';
      const domain = email.split('@')[1]?.toLowerCase();

      // 2. Block Disposable Emails
      if (domain && disposableDomains.includes(domain)) {
        console.warn(`Blocked disposable email login: ${email}`);
        // Optional: delete user from Auth if you want to be aggressive
        // await supabaseAdmin.auth.admin.deleteUser(user.id);
        return NextResponse.redirect(new URL(`/auth/auth-code-error?error=${encodeURIComponent('Disposable email providers are not allowed. Please use a permanent email.')}`, origin))
      }

      // 3. Log the successful signup attempt
      await supabaseAdmin.from('signup_attempts').insert({
        ip_address: ip,
        email: email
      });

      // Mirror to public.users table using upsert on email to handle stale records (e.g. after manual auth deletion)
      const { error: upsertError } = await supabaseAdmin
        .from('users')
        .upsert({
          id: user.id,
          email: email, 
          updated_at: new Date().toISOString(),
        }, { onConflict: 'email' });

      if (upsertError) {
        console.error('Error mirroring user to public.users:', upsertError);
      }

      const redirectUrl = new URL(next, request.url);
      return NextResponse.redirect(redirectUrl);
    }
  }

  return NextResponse.redirect(new URL('/auth/auth-code-error', origin))
}
