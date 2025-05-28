import {
  FacebookIcon,
  TwitterIcon,
  YoutubeIcon,
  LinkedinIcon,
  InstagramIcon,
} from 'lucide-react'
import { Link } from 'react-router-dom'

const FooterNav = () => {
  const footerLinks = [
    {
      title: 'Support',
      links: [
        { text: 'Product Support', href: '#' },
        { text: 'Contact Us', href: '#' },
        { text: 'Product Recall', href: '#' },
        { text: 'Commercial RMA', href: '#' },
        { text: 'Retail RMA', href: '#' },
        { text: 'Pro Partner Portal', href: '#' },
      ],
    },
    {
      title: 'Company',
      links: [
        { text: 'Why PNY', href: '/#whypny' },
        { text: 'About PNY', href: '/about' },
        { text: 'Shop All', href: '/shop-all' },
        { text: 'Pro in the News', href: '#' },
        { text: 'Virtual Events', href: '#' },
        { text: 'Resource Center', href: '#' },
        { text: 'Where to Buy', href: '#' },
        { text: 'Contact Us', href: '/contact-us' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { text: 'Legal Overview', href: '#' },
        { text: 'Privacy Policy', href: '#' },
        { text: 'Cookie Policy', href: '#' },
        { text: 'Terms of Use', href: '#' },
        { text: 'Term of Sale', href: '#' },
        { text: 'Disclaimer & 3rd Party Links', href: '#' },
        { text: 'Our Commitment to Accessibility', href: '#' },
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
                  {link.href === '/about' || link.href === '/shop-all' || link.href === '/contact-us' ? (
                    <Link
                      to={link.href}
                      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                      className="text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      {link.text}
                    </Link>
                  ) : link.href === '/#whypny' ? (
                    <Link
                      to="/"
                      onClick={() => {
                        setTimeout(() => {
                          const element = document.getElementById('whypny');
                          if (element) {
                            const headerHeight = 150; // Adjust this value based on your header height
                            const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
                            const offsetPosition = elementPosition - headerHeight;
                            
                            window.scrollTo({
                              top: offsetPosition,
                              behavior: 'smooth'
                            });
                          }
                        }, 100);
                      }}
                      className="text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      {link.text}
                    </Link>
                  ) : (
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      {link.text}
                    </a>
                  )}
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