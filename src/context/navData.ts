import type { NavConfig } from '../types/nav';

export const NAV_CONFIG: NavConfig = {
  topLinks: [
    { label: 'Partnership', href: '/partner/partnerships' },
    { label: 'Shop', href: 'https://shop.tarubali.com/', external: true },
  ],
  groups: [
    {
      title: 'Products',
      links: [
        { label: 'Herbal Body Oil', href: '/?product=product-1' },
        { label: 'Herbal Soap', href: '/?product=product' },
        { label: 'Benefits', href: '/?pop_up=ingredients' },
      ],
    },
    {
      title: 'Navigate',
      links: [
        { label: 'About', href: '/#about' },
        { label: 'Ingredients', href: '/?pop_up=ingredients' },
        { label: 'The Partnership', href: '/partner/partnerships' },
        { label: 'How To Use', href: '/?pop_up=how-to-use' },
      ],
    },
  ],
  languages: ['EN', 'AR', 'DE'],
  footerLinks: [
    { label: 'Contact Us', href: '/contact/contact-us' },
    { label: 'Find Taru Bali in My Region', href: '/?pop_up=find-us' },
    { label: "FAQ's", href: '/#faqs' },
    { label: 'Instagram', href: 'https://www.instagram.com/tarubaliofficial/', external: true },
  ],
};
