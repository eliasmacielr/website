import ContactInfo from '../../../components/pages/ContactInfo'
import { pageMetadata } from '../../../lib/i18n'

export const metadata = pageMetadata('/contact-info', 'es')

export default function Page() {
  return <ContactInfo lang='es' />
}
