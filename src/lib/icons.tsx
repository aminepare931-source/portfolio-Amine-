import { ElementType } from 'react'
import {
  SiJavascript, SiTypescript, SiPython, SiCplusplus, SiPhp, SiGo, SiGnubash, SiPostgresql, SiReact, SiTailwindcss,
  SiCloudflare, SiVercel, SiNodedotjs, SiSupabase, SiFirebase, SiWhatsapp, SiGooglegemini, SiVite, SiGithub,
} from 'react-icons/si'
import { Shield, ShieldCheck, Lock, Server, Wallet, Palette, Plug, ShoppingCart, Sparkles, Database, KeyRound, Code2 } from 'lucide-react'

export { SiJavascript, SiTypescript, SiPython, SiCplusplus, SiPhp, SiGo, SiGnubash, SiPostgresql, SiReact, SiTailwindcss, SiCloudflare, SiVercel, SiNodedotjs, SiSupabase, SiFirebase, SiWhatsapp, SiGooglegemini, SiVite, SiGithub }

const MAP: [RegExp, ElementType][] = [
  [/typescript/i, SiTypescript], [/python/i, SiPython], [/c \/ c\+\+/i, SiCplusplus], [/php/i, SiPhp], [/golang|^go/i, SiGo],
  [/bash/i, SiGnubash], [/sql & nosql/i, SiPostgresql], [/pentest|audit/i, Shield], [/apis & tokens/i, KeyRound], [/hardening/i, Server],
  [/chiffrement/i, Lock], [/react/i, SiReact], [/tailwind/i, SiTailwindcss], [/cloudflare/i, SiCloudflare], [/e-commerce/i, ShoppingCart],
  [/node/i, SiNodedotjs], [/rest api/i, Plug], [/supabase/i, SiSupabase], [/mobile money/i, Wallet], [/firebase/i, SiFirebase],
  [/whatsapp/i, SiWhatsapp], [/gemini/i, SiGooglegemini], [/branding|cr[ée]ation/i, Palette],
]
export function skillIcon(name: string): ElementType {
  for (const [re, ic] of MAP) if (re.test(name)) return ic
  return Code2
}
export const FallbackIcon = Sparkles
export const DbIcon = Database
export const ShieldIcon = ShieldCheck
