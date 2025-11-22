'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, Clock, ChefHat } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_RESTAURANT_MENU = {
  title: 'Our Exquisite Menu',
  subtitle: 'Crafted with passion, served with elegance',
  categories: [
    {
      id: 'appetizers',
      name: 'Appetizers',
      icon: '🥗',
    },
    {
      id: 'mains',
      name: 'Main Courses',
      icon: '🍽️',
    },
    {
      id: 'desserts',
      name: 'Desserts',
      icon: '🍰',
    },
  ],
  menuItems: {
    appetizers: [
      {
        id: '1',
        name: 'Truffle Arancini',
        description: 'Crispy risotto balls with black truffle and parmesan',
        price: '$18',
        rating: 4.9,
        prepTime: '15 min',
        imageUrl:
          'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=400&h=300&fit=crop',
        imageAlt: 'Truffle Arancini',
        isSignature: true,
      },
      {
        id: '2',
        name: 'Seared Scallops',
        description: 'Pan-seared scallops with cauliflower purée and pancetta',
        price: '$24',
        rating: 4.8,
        prepTime: '12 min',
        imageUrl: 'https://images.unsplash.com/photo-1559847844-d721426d6edc?w=400&h=300&fit=crop',
        imageAlt: 'Seared Scallops',
        isSignature: false,
      },
    ],
    mains: [
      {
        id: '3',
        name: 'Wagyu Beef Tenderloin',
        description: 'Premium wagyu with roasted vegetables and red wine jus',
        price: '$65',
        rating: 5.0,
        prepTime: '25 min',
        imageUrl: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop',
        imageAlt: 'Wagyu Beef Tenderloin',
        isSignature: true,
      },
      {
        id: '4',
        name: 'Lobster Thermidor',
        description: 'Fresh lobster in creamy cognac sauce with herbs',
        price: '$48',
        rating: 4.9,
        prepTime: '20 min',
        imageUrl:
          'https://images.unsplash.com/photo-1615141982883-c7ad0e69fd62?w=400&h=300&fit=crop',
        imageAlt: 'Lobster Thermidor',
        isSignature: false,
      },
    ],
    desserts: [
      {
        id: '5',
        name: 'Chocolate Soufflé',
        description: 'Dark chocolate soufflé with vanilla bean ice cream',
        price: '$16',
        rating: 4.8,
        prepTime: '18 min',
        imageUrl: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop',
        imageAlt: 'Chocolate Soufflé',
        isSignature: true,
      },
      {
        id: '6',
        name: 'Crème Brûlée',
        description: 'Classic vanilla custard with caramelized sugar',
        price: '$14',
        rating: 4.7,
        prepTime: '5 min',
        imageUrl:
          'https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?w=400&h=300&fit=crop',
        imageAlt: 'Crème Brûlée',
        isSignature: false,
      },
    ],
  },
  reservationText: 'Reserve Your Table',
  reservationHref: '/reservations',
} as const;

type RestaurantMenuProps = Partial<typeof DEFAULT_RESTAURANT_MENU>;

export default function Restaurantmenu(props: RestaurantMenuProps) {
  const config = { ...DEFAULT_RESTAURANT_MENU, ...props };
  const navigate = useSmartNavigation();
  const [activeCategory, setActiveCategory] = useState(config.categories[0].id);

  const handleReservation = () => {
    navigate(config.reservationHref);
  };

  return (
    <section id="restaurant-menu" className="bg-background text-foreground py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>
        </div>

        {/* Menu Categories */}
        <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-12 bg-muted">
            {config.categories.map((category, idx) => (
              <TabsTrigger
                key={category.id}
                value={category.id}
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground"
              >
                <span className="mr-2 text-lg">{category.icon}</span>
                <span data-editable={`categories[${idx}].name`}>{category.name}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Menu Items */}
          {config.categories.map(category => (
            <TabsContent key={category.id} value={category.id}>
              <div className="grid gap-8 md:grid-cols-2">
                {config.menuItems[category.id as keyof typeof config.menuItems]?.map(
                  (item, idx) => (
                    <Card
                      key={item.id}
                      className="bg-card text-card-foreground overflow-hidden hover:shadow-lg transition-shadow"
                    >
                      <div className="flex flex-col sm:flex-row">
                        <div className="relative w-full sm:w-48 h-48 sm:h-auto">
                          <Image
                            src={item.imageUrl}
                            alt={item.imageAlt}
                            fill
                            className="object-cover"
                            data-editable-src={`menuItems.${category.id}[${idx}].imageUrl`}
                          />
                          {item.isSignature && (
                            <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">
                              <ChefHat className="w-3 h-3 mr-1" />
                              Signature
                            </Badge>
                          )}
                        </div>

                        <CardContent className="flex-1 p-6">
                          <div className="flex justify-between items-start mb-3">
                            <h3 className="text-xl font-semibold">
                              <span data-editable={`menuItems.${category.id}[${idx}].name`}>
                                {item.name}
                              </span>
                            </h3>
                            <span className="text-2xl font-bold text-primary">
                              <span data-editable={`menuItems.${category.id}[${idx}].price`}>
                                {item.price}
                              </span>
                            </span>
                          </div>

                          <p className="text-muted-foreground mb-4">
                            <span data-editable={`menuItems.${category.id}[${idx}].description`}>
                              {item.description}
                            </span>
                          </p>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center">
                                <Star className="w-4 h-4 text-yellow-500 fill-current mr-1" />
                                <span className="text-sm font-medium">
                                  <span data-editable={`menuItems.${category.id}[${idx}].rating`}>
                                    {item.rating}
                                  </span>
                                </span>
                              </div>
                              <div className="flex items-center text-muted-foreground">
                                <Clock className="w-4 h-4 mr-1" />
                                <span className="text-sm">
                                  <span data-editable={`menuItems.${category.id}[${idx}].prepTime`}>
                                    {item.prepTime}
                                  </span>
                                </span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </div>
                    </Card>
                  )
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <Button
            size="lg"
            onClick={handleReservation}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg"
            data-editable-href="reservationHref"
            data-href={config.reservationHref}
          >
            <span data-editable="reservationText">{config.reservationText}</span>
          </Button>
        </div>
      </div>
    </section>
  );
}
