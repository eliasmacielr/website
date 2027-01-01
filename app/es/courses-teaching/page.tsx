import CoursesAndTeaching from '../../../components/pages/CoursesAndTeaching'
import { pageMetadata } from '../../../lib/i18n'

export const metadata = pageMetadata('/courses-teaching', 'es')

export default function Page() {
  return <CoursesAndTeaching lang='es' />
}
