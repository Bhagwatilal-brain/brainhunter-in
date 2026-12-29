import LegalDocumentLayout from '../components/legal/LegalDocumentLayout.jsx'
import privacyMarkdown from '../data/legal/privacy-policy.md?raw'

export default function PrivacyPolicy() {
  return (
    <LegalDocumentLayout
      title="Privacy Policy"
      breadcrumbLabel="Privacy Policy"
      markdown={privacyMarkdown}
      tocLevels={[2, 3]}
      defaultTocTitle="Overview"
      siblingLink={{ to: '/terms-and-conditions', label: 'Read Terms and Conditions' }}
    />
  )
}
