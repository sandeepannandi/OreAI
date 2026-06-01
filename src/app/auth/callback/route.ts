import { NextResponse } from 'next/server'
import { createClient } from '@/utils/supabase/server'
import { supabaseAdmin } from '@/utils/supabase/admin'
import disposableDomains from 'disposable-email-domains'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const next = searchParams.get('next') ?? '/'

  // 1. IP-Based Signup Throttling (3 per hour)
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || '127.0.0.1';
  const oneHourAgo = new Date(Date.now() - 3600000).toISOString();
  
  const { count: signupCount } = await supabaseAdmin
    .from('signup_attempts')
    .select('*', { count: 'exact', head: true })
    .eq('ip_address', ip)
    .gte('created_at', oneHourAgo);

  if (signupCount !== null && signupCount >= 3) {
    console.warn(`Rate limit exceeded for IP: ${ip}`);
    return NextResponse.redirect(`${origin}/auth/auth-code-error?error=Too many accounts created from this IP. Please try again later.`)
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
        return NextResponse.redirect(`${origin}/auth/auth-code-error?error=Disposable email providers are not allowed. Please use a permanent email.`)
      }

      // 3. Log the successful signup attempt
      await supabaseAdmin.from('signup_attempts').insert({
        ip_address: ip,
        email: email
      });

      // Mirror to public.users table
      const { data: existingUser } = await supabaseAdmin
        .from('users')
        .select('id')
        .eq('id', user.id)
        .maybeSingle();

      if (!existingUser && user.email) {
        await supabaseAdmin.from('users').insert({
          id: user.id,
          email: user.email
        });
      }

      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  return NextResponse.redirect(`${origin}/auth/auth-code-error`)
}
