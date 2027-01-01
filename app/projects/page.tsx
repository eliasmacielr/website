import Projects from '../../components/pages/Projects'
import { pageMetadata } from '../../lib/i18n'

export const metadata = pageMetadata('/projects', 'en')

export default function Page() {
  return <Projects lang='en' />
}
