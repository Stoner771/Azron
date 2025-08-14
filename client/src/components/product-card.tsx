import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/cart-store";
import { useToast } from "@/hooks/use-toast";
import type { CartItem } from "@shared/cart-schema";

interface ProductCardProps {
  title: string;
  price: string;
  duration: string;
  features: string[];
  badge?: {
    text: string;
    color: string;
  };
  buttonColor: string;
  borderColor?: string;
  isPremium?: boolean;
  platform: "android" | "pc" | "ios";
}

export default function ProductCard({
  title,
  price,
  duration,
  features,
  badge,
  buttonColor,
  borderColor,
  isPremium = false,
  platform
}: ProductCardProps) {
  const { addItem } = useCartStore();
  const { toast } = useToast();

  const handleAddToCart = () => {
    const cartItem: CartItem = {
      id: `${platform}-${title.toLowerCase().replace(/\s+/g, '-')}`,
      title,
      price,
      platform,
      duration,
      features,
      quantity: 1
    };
    
    addItem(cartItem);
    toast({
      title: "Added to Cart",
      description: `${title} has been added to your cart`,
    });
  };
  const cardClass = isPremium 
    ? "bg-dark-surface rounded-2xl p-6 border-2 border-yellow-500/50 hover:border-yellow-500 transition-all group hover:shadow-xl hover:shadow-yellow-500/20 relative overflow-hidden"
    : `bg-dark-surface rounded-2xl p-6 border border-gray-800 ${borderColor ? `hover:${borderColor}/50` : 'hover:border-electric-blue/50'} transition-all group hover:shadow-xl hover:shadow-electric-blue/10`;

  return (
    <div className={cardClass} data-testid={`card-product-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      {isPremium && (
        <div className="absolute top-0 right-0 bg-gradient-to-l from-yellow-500 to-orange-500 text-black px-4 py-1 text-sm font-bold">
          PREMIUM
        </div>
      )}
      
      <div className="flex items-center justify-between mb-4">
        <h4 className={`text-2xl font-bold ${isPremium ? 'text-yellow-400' : badge ? `text-${badge.color}-400` : 'text-electric-blue'}`}>
          {title}
        </h4>
        {badge && !isPremium && (
          <span className={`bg-${badge.color}-500/20 text-${badge.color}-400 px-3 py-1 rounded-full text-sm font-semibold`}>
            {badge.text}
          </span>
        )}
      </div>
      
      <div className="mb-6">
        <div className="text-3xl font-bold text-white mb-2" data-testid={`text-price-${title.toLowerCase().replace(/\s+/g, '-')}`}>
          {price}
        </div>
        <div className="text-gray-400">{duration}</div>
      </div>

      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center text-gray-300" data-testid={`feature-${index}`}>
            <i className="fas fa-check text-green-400 mr-3"></i>
            {feature}
          </li>
        ))}
      </ul>

      <Button 
        onClick={handleAddToCart}
        className={`w-full ${buttonColor} py-3 rounded-xl font-bold hover:shadow-lg transition-all transform group-hover:scale-105`}
        data-testid={`button-purchase-${title.toLowerCase().replace(/\s+/g, '-')}`}
      >
        Add to Cart
      </Button>
    </div>
  );
}
