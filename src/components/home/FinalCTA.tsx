import { routes } from '../../data/site'
import { CTASection } from '../shared/CTASection'

export function FinalCTA() {
  return (
    <CTASection
      id="cta-heading"
      title="Ready to Take Your Business Online?"
      description="Let's create a digital presence that represents your business and helps you reach more potential customers."
      primary={{ label: 'Start Your Project', to: routes.contact }}
      secondary={{ label: 'Contact Us', to: routes.contact }}
    />
  )
}
