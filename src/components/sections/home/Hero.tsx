'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Clock, MapPin, ChefHat } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  title: 'Saveur Élégant',
  subtitle: 'Where Culinary Art Meets Timeless Elegance',
  description:
    'Experience the finest French cuisine crafted with passion and precision. Our award-winning chefs create unforgettable dining experiences using the freshest local ingredients.',
  ctaText: 'Reserve Your Table',
  ctaHref: '#reservation',
  secondaryCtaText: 'View Menu',
  secondaryCtaHref: '#restaurant-menu',
  heroImageUrl:
    'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop',
  heroImageAlt: 'Elegant restaurant interior with warm lighting',
  rating: '4.9',
  reviewCount: '2,847',
  location: 'Downtown Paris',
  openTime: '5:30 PM - 11:00 PM',
  specialties: ['French Cuisine', 'Wine Pairing', 'Private Dining'],
  accentText: 'Michelin Recommended',
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handlePrimaryClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryClick = () => {
    navigate(config.secondaryCtaHref);
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-background text-foreground overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={config.heroImageUrl}
          alt={config.heroImageAlt}
          data-editable-src="heroImageUrl"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/60 backdrop-blur-[1px]" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="grid gap-12 lg:grid-cols-2 items-center w-full">
          {/* Left Content */}
          <div
            className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {/* Accent Badge */}
            <div className="flex items-center gap-2">
              <ChefHat className="h-5 w-5 text-accent" />
              <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20">
                <span data-editable="accentText">{config.accentText}</span>
              </Badge>
            </div>

            {/* Main Heading */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight">
                <span
                  data-editable="title"
                  className="bg-gradient-to-r from-foreground to-foreground/80 bg-clip-text text-transparent"
                >
                  {config.title}
                </span>
              </h1>
              <p className="text-xl sm:text-2xl text-muted-foreground font-light">
                <span data-editable="subtitle">{config.subtitle}</span>
              </p>
            </div>

            {/* Description */}
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              <span data-editable="description">{config.description}</span>
            </p>

            {/* Stats Row */}
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4 text-accent fill-accent" />
                <span className="font-semibold">
                  <span data-editable="rating">{config.rating}</span>
                </span>
                <span className="text-muted-foreground">
                  (<span data-editable="reviewCount">{config.reviewCount}</span> reviews)
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span data-editable="location">{config.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span data-editable="openTime">{config.openTime}</span>
              </div>
            </div>

            {/* Specialties */}
            <div className="flex flex-wrap gap-2">
              {config.specialties.map((specialty, idx) => (
                <Badge key={idx} variant="outline" className="border-border/50">
                  <span data-editable={`specialties[${idx}]`}>{specialty}</span>
                </Badge>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                size="lg"
                onClick={handlePrimaryClick}
                data-editable-href="ctaHref"
                data-href={config.ctaHref}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300 hover:scale-105"
              >
                <span data-editable="ctaText">{config.ctaText}</span>
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleSecondaryClick}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="border-border hover:bg-accent hover:text-accent-foreground px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-300"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Right Content - Feature Card */}
          <div
            className={`lg:justify-self-end transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <Card className="bg-card/80 backdrop-blur-sm border-border/50 shadow-2xl max-w-md">
              <CardContent className="p-8 space-y-6">
                <div className="text-center space-y-2">
                  <div className="flex justify-center">
                    <ChefHat className="h-12 w-12 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold text-card-foreground">Tonight's Special</h3>
                  <p className="text-muted-foreground">
                    Chef's signature tasting menu featuring seasonal ingredients
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Available</span>
                    <Badge className="bg-accent/10 text-accent">Limited Seats</Badge>
                  </div>

                  <Button
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                    onClick={handlePrimaryClick}
                  >
                    Book Now
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background/20 to-transparent pointer-events-none" />
    </section>
  );
}
