import LegalDocumentLayout from '../components/legal/LegalDocumentLayout.jsx'
import termsMarkdown from '../data/legal/terms-and-conditions.md?raw'

export default function TermsAndConditions() {
  return (
    <LegalDocumentLayout
      title="Terms and Conditions"
      breadcrumbLabel="Terms and Conditions"
      markdown={termsMarkdown}
      tocLevels={[2]}
      defaultTocTitle=""
      siblingLink={{ to: '/privacy-policy', label: 'Read Privacy Policy' }}
    />
  )
}
