import { ReactNode } from 'react'
import Seo from './Seo'
import { PAGE_SEO } from '../seoRoutes'
export default function Page({ path, children }: { path: string; children: ReactNode }) {
  return <div className="pt-24 sm:pt-28"><Seo path={path} {...PAGE_SEO[path]} />{children}</div>
}
