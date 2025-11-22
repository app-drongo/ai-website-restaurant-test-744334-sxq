'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ChefHat, MapPin, Phone, Mail, Facebook, Instagram, Twitter } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  brandName: 'Bella Vista',
  tagline: 'Authentic Italian Cuisine',
  description:
    'Experience the finest Italian dining with fresh ingredients, traditional recipes, and warm hospitality in the heart of the city.',

  // Contact Information
  address: '123 Culinary Street, Downtown District',
  phone: '+1 (555) 123-4567',
  email: 'hello@bellavista.com',

  // Company Links
  companyLinks: [
    { label: 'About Us', href: '#about' },
    { label: 'Our Story', href: '#story' },
  ],

  // Legal Links
  legalLinks: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
  ],

  // Social Media
  socialLinks: [
    { platform: 'Facebook', href: 'https://facebook.com/bellavista', icon: 'Facebook' },
    { platform: 'Instagram', href: 'https://instagram.com/bellavista', icon: 'Instagram' },
    { platform: 'Twitter', href: 'https://twitter.com/bellavista', icon: 'Twitter' },
  ],

  // CTA
  reservationText: 'Make a Reservation',
  reservationHref: '/reservations',

  // Copyright
  copyrightText: '© 2024 Bella Vista Restaurant. All rights reserved.',

  // Hours
  hoursTitle: 'Hours',
  hours: [
    'Monday - Thursday: 5:00 PM - 10:00 PM',
    'Friday - Saturday: 5:00 PM - 11:00 PM',
    'Sunday: 4:00 PM - 9:00 PM',
  ],
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  const handleReservationClick = () => {
    navigate(config.reservationHref);
  };

  const handleLinkClick = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(href);
    }
  };

  const handleSocialClick = (href: string) => {
    window.open(href, '_blank', 'noopener,noreferrer');
  };

  const renderSocialIcon = (iconName: string) => {
    switch (iconName) {
      case 'Facebook':
        return <Facebook className="h-5 w-5" />;
      case 'Instagram':
        return <Instagram className="h-5 w-5" />;
      case 'Twitter':
        return <Twitter className="h-5 w-5" />;
      default:
        return null;
    }
  };

  return (
    <footer id="footer" className="bg-card text-card-foreground border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Main Footer Content */}
        <div className="grid gap-8 lg:grid-cols-4 md:grid-cols-2">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-primary text-primary-foreground p-2 rounded-lg">
                <ChefHat className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold">
                  <span data-editable="brandName">{config.brandName}</span>
                </h3>
                <p className="text-sm text-muted-foreground">
                  <span data-editable="tagline">{config.tagline}</span>
                </p>
              </div>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary mt-1 flex-shrink-0" />
                <span className="text-sm">
                  <span data-editable="address">{config.address}</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-sm">
                  <span data-editable="phone">{config.phone}</span>
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary flex-shrink-0" />
                <span className="text-sm">
                  <span data-editable="email">{config.email}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {config.companyLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-editable-href={`companyLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`companyLinks[${idx}].label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>

            <h4 className="font-semibold mb-4 mt-8">Legal</h4>
            <ul className="space-y-3">
              {config.legalLinks.map((link, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    data-editable-href={`legalLinks[${idx}].href`}
                    data-href={link.href}
                  >
                    <span data-editable={`legalLinks[${idx}].label`}>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Reservation */}
          <div>
            <h4 className="font-semibold mb-4">
              <span data-editable="hoursTitle">{config.hoursTitle}</span>
            </h4>
            <ul className="space-y-2 mb-6">
              {config.hours.map((hour, idx) => (
                <li key={idx} className="text-sm text-muted-foreground">
                  <span data-editable={`hours[${idx}]`}>{hour}</span>
                </li>
              ))}
            </ul>

            <Button
              onClick={handleReservationClick}
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              data-editable-href="reservationHref"
              data-href={config.reservationHref}
            >
              <span data-editable="reservationText">{config.reservationText}</span>
            </Button>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            <span data-editable="copyrightText">{config.copyrightText}</span>
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            {config.socialLinks.map((social, idx) => (
              <button
                key={idx}
                onClick={() => handleSocialClick(social.href)}
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label={social.platform}
                data-editable-href={`socialLinks[${idx}].href`}
                data-href={social.href}
              >
                {renderSocialIcon(social.icon)}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
