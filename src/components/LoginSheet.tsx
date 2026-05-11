'use client'

import { useState } from 'react'
import type { Strings } from '@/lib/i18n'
import { signIn } from '@/lib/auth-client'
import { Icons } from './icons'

interface LoginSheetProps {
  open: boolean
  onClose: () => void
  t: Strings
}

type State = 'idle' | 'loading' | 'sent' | 'error'

export function LoginSheet({ open, onClose, t }: LoginSheetProps) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<State>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  if (!open) return null

  async function handleGitHub() {
    setState('loading')
    await signIn.social({ provider: 'github', callbackURL: '/' })
    // Browser redirects — no setState needed after this
  }

  async function handleMagicLink(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    setState('loading')
    setErrorMsg('')

    const res = await signIn.magicLink({ email: email.trim(), callbackURL: '/' })
    if (res.error) {
      setErrorMsg(res.error.message ?? 'Something went wrong.')
      setState('error')
    } else {
      setState('sent')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 panel-in">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="relative w-full max-w-[380px] rounded-2xl border border-line bg-ink-900 p-6">
        <button
          onClick={onClose}
          className="spring absolute top-3 right-3 w-8 h-8 rounded-md border border-line bg-ink-850 text-fg-dim flex items-center justify-center"
        >
          {Icons.close({ width: 14, height: 14 })}
        </button>

        <div className="flex items-center gap-2.5 mb-5">
          <div className="w-7 h-7 rounded-md bg-ink-850 border border-line flex items-center justify-center">
            {Icons.pulse({ width: 14, height: 14 })}
          </div>
          <div className="text-[14px] font-semibold tracking-tight">{t.brand}</div>
        </div>

        {state === 'sent' ? (
          <div className="py-4">
            <div className="text-[18px] font-semibold tracking-tight mb-2">Check your inbox</div>
            <p className="text-[13px] text-fg-dim leading-relaxed">
              We sent a sign-in link to <span className="text-fg">{email}</span>.
              The link expires in 10 minutes.
            </p>
            {/* Dev hint */}
            <p className="text-[11px] text-fg-faint mt-4 leading-relaxed">
              In development, the link is printed to the server console.
            </p>
            <button
              onClick={() => { setState('idle'); setEmail('') }}
              className="spring mt-5 w-full h-9 rounded-md border border-line bg-ink-850 hover:bg-[#141414] text-[13px] text-fg"
            >
              Use a different email
            </button>
          </div>
        ) : (
          <>
            <div className="text-[18px] font-semibold tracking-tight">{t.login}</div>
            <div className="text-[12.5px] text-fg-dim mt-1">{t.login_sub}</div>

            <div className="mt-5 flex flex-col gap-2">
              {/* GitHub OAuth */}
              <button
                onClick={handleGitHub}
                disabled={state === 'loading'}
                className="spring h-10 rounded-md bg-fg text-ink-950 text-[13px] font-medium flex items-center justify-center gap-2 hover:bg-white disabled:opacity-60"
              >
                {Icons.github({ width: 14, height: 14 })}
                <span>
                  {state === 'loading' ? 'Redirecting…' : `${t.login} · GitHub`}
                </span>
              </button>

              <div className="flex items-center gap-2 text-[10.5px] uppercase tracking-[0.15em] text-fg-faint my-1">
                <span className="flex-1 h-px bg-line" />
                <span>or</span>
                <span className="flex-1 h-px bg-line" />
              </div>

              {/* Magic link form */}
              <form onSubmit={handleMagicLink} className="flex flex-col gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  required
                  className="h-10 px-3 rounded-md bg-ink-850 border border-line text-[13px] outline-none focus:border-line-strong text-fg placeholder:text-fg-faint"
                />
                <button
                  type="submit"
                  disabled={state === 'loading' || !email.trim()}
                  className="spring h-10 rounded-md border border-line bg-ink-850 hover:bg-[#141414] text-[13px] text-fg disabled:opacity-60"
                >
                  {state === 'loading' ? 'Sending…' : 'Send magic link'}
                </button>
              </form>

              {state === 'error' && (
                <p className="text-[12px] text-red-400 text-center">{errorMsg}</p>
              )}
            </div>

            <div className="text-[10.5px] text-fg-faint mt-5 leading-[1.5]">
              Secured by Better Auth. No tracking, no third-party cookies.
            </div>
          </>
        )}
      </div>
    </div>
  )
}
