"use client";

import {
  FacebookIcon,
  TwitterIcon,
  YoutubeIcon,
  LinkedinIcon,
  InstagramIcon,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const FooterNav = () => {
  const router = useRouter();

  const footerLinks = [
    {
      title: "Support",
      links: [
        { text: "Product Support", href: "#" },
        { text: "Contact Us", href: "/contact-us" },
        { text: "Product Recall", href: "#" },
        { text: "Commercial RMA", href: "#" },
        { text: "Retail RMA", href: "#" },
        { text: "Pro Partner Portal", href: "#" },
      ],
    },
    {
      title: "Company",
      links: [
        { text: "Why PNY", href: "/#whypny" },
        { text: "About PNY", href: "/about-us" },
        { text: "Shop All", href: "/products" },
        { text: "Pro in the News", href: "#" },
        { text: "Virtual Events", href: "#" },
        { text: "Where to Buy", href: "#" },
      ],
    },
    {
      title: "Legal",
      links: [
        { text: "Legal Overview", href: "#" },
        { text: "Privacy Policy", href: "#" },
        { text: "Terms of Use", href: "#" },
        { text: "Term of Sale", href: "#" },
        { text: "Disclaimer & 3rd Party Links", href: "#" },
        { text: "Our Commitment to Accessibility", href: "#" },
      ],
    },
  ];

  const socialLinks = [
    { icon: FacebookIcon, href: "https://web.facebook.com/pnysrilanka", label: "Facebook" },
    { icon: TwitterIcon, href: "https://x.com/PNYTechnologies?ref_src=twsrc%5Egoogle%7Ctwcamp%5Eserp%7Ctwgr%5Eauthor", label: "Twitter" },
    { icon: YoutubeIcon, href: "https://www.youtube.com/user/pnyasia", label: "YouTube" },
    { icon: LinkedinIcon, href: "https://www.linkedin.com/company/pny-technologies/", label: "LinkedIn" },
    { icon: InstagramIcon, href: "https://www.instagram.com/pnytechnologies.lk/", label: "Instagram" },
  ];

  const handleScrollToWhyPNY = () => {
    router.push("/");
    setTimeout(() => {
      const element = document.getElementById("whypny");
      if (element) {
        const headerHeight = 150;
        const position = element.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({
          top: position - headerHeight,
          behavior: "smooth",
        });
      }
    }, 500);
  };

  return (
    <footer className="bg-[#1A1A1A] text-white py-16 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        {footerLinks.map((section, index) => (
          <div key={index}>
            <h3 className="text-lg font-bold mb-6">{section.title}</h3>
            <ul className="space-y-4">
              {section.links.map((link, linkIndex) => (
                <li key={linkIndex}>
                  {link.href === "/about" ||
                  link.href === "/shop-all" ||
                  link.href === "/contact-us" ? (
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      {link.text}
                    </Link>
                  ) : link.href === "/#whypny" ? (
                    <div
                      onClick={handleScrollToWhyPNY}
                      className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer"
                    >
                      {link.text}
                    </div>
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

        <div>
          <h3 className="text-lg font-bold mb-6">Connect With Us</h3>
          <div className="flex space-x-4">
            {socialLinks.map((social, index) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="text-gray-400 hover:text-white transition-colors duration-200 p-2 hover:bg-gray-800 rounded-md"
                >
                  <IconComponent className="w-5 h-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterNav;
