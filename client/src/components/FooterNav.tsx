import {
  FacebookIcon,
  TwitterIcon,
  YoutubeIcon,
  LinkedinIcon,
  InstagramIcon,
} from 'lucide-react'
const FooterNav = () => {
  const footerLinks = [
    {
      title: 'Support',
      links: [
        'Product Support',
        'Contact Us',
        'Product Recall',
        'Commercial RMA',
        'Retail RMA',
        'Pro Partner Portal',
      ],
    },
    {
      title: 'Company',
      links: [
        'Why PNY',
        'About PNY',
        'Press Center',
        'Pro in the News',
        'Virtual Events',
        'Resource Center',
        'Where to Buy',
        'Contact Us',
      ],
    },
    {
      title: 'Legal',
      links: [
        'Legal Overview',
        'Privacy Policy',
        'Cookie Policy',
        'Terms of Use',
        'Term of Sale',
        'Disclaimer & 3rd Party Links',
        'Our Commitment to Accessibility',
      ],
    },
  ]
  const socialLinks = [
    {
      icon: FacebookIcon,
      href: '#',
      label: 'Facebook',
    },
    {
      icon: TwitterIcon,
      href: '#',
      label: 'Twitter',
    },
    {
      icon: YoutubeIcon,
      href: '#',
      label: 'YouTube',
    },
    {
      icon: LinkedinIcon,
      href: '#',
      label: 'LinkedIn',
    },
    {
      icon: InstagramIcon,
      href: '#',
      label: 'Instagram',
    },
  ]
  return (
    <footer className="bg-[#1A1A1A] text-white py-16 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {footerLinks.map((section, index) => (
          <div key={index}>
            <h3 className="text-lg font-bold mb-6">{section.title}</h3>
            <ul className="space-y-4">
              {section.links.map((link, linkIndex) => (
                <li key={linkIndex}>
                  <a
                    href="#"
                    className="text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {/* Connect With Us Section */}
        <div>
          <h3 className="text-lg font-bold mb-6">Connect With Us</h3>
          <div className="flex space-x-4">
            {socialLinks.map((social, index) => {
              const IconComponent = social.icon
              return (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="text-gray-400 hover:text-white transition-colors duration-200 p-2 hover:bg-gray-800 rounded-md"
                >
                  <IconComponent className="w-5 h-5" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
export default FooterNav
