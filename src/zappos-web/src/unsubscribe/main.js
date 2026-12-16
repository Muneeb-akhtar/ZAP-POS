import '@fontsource-variable/bricolage-grotesque'
import '@fontsource/inter/latin-400.css'
import '@fontsource/inter/latin-700.css'
import '../styles.css'
import './unsubscribe.css'
import { SUPABASE_ANON_KEY, SUPABASE_URL } from '../lib/content.js'

// The link in every outreach email: /unsubscribe/?t=<private token>. A button (not the page load) does the unsubscribe,
// so an email scanner that opens the link cannot unsubscribe someone by accident.
const token = new URLSearchParams(location.search).get('t') ?? ''
const msg = document.getElementById('msg')
const go = document.getElementById('go')

if (token.length !== 32) {
  msg.textContent = token === 'test'
    ? 'This is the link from your test email. In a real email it unsubscribes that person.'
    : 'This link is not complete. Please use the unsubscribe link from the email, or reply to the email and ask us to remove you.'
} else {
  msg.textContent = 'Click the button and we will not email you again.'
  go.hidden = false
  go.addEventListener('click', async () => {
    go.disabled = true
    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/outreach_unsubscribe`, {
        method: 'POST',
        headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_token: token }),
      })
      if (!res.ok) throw new Error(String(res.status))
      const ok = await res.json()
      go.hidden = true
      msg.textContent = ok ? 'Done. You will not get any more emails from ZAP POS.' : 'We could not find this address. If emails keep coming, reply to one and we will remove you.'
    } catch {
      go.disabled = false
      msg.textContent = 'Something went wrong. Please try again, or reply to the email and we will remove you.'
    }
  })
}
