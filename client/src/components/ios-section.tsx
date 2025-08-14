import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/cart-store";
import { useToast } from "@/hooks/use-toast";
import type { CartItem } from "@shared/cart-schema";

export default function IOSSection() {
  const { addItem } = useCartStore();
  const { toast } = useToast();

  const handleAddToCart = (plan: any) => {
    const cartItem: CartItem = {
      id: `ios-${plan.title.toLowerCase()}`,
      title: plan.title,
      price: plan.price,
      platform: "ios",
      duration: plan.duration,
      features: plan.features,
      quantity: 1
    };
    
    addItem(cartItem);
    toast({
      title: "Added to Cart",
      description: `${plan.title} plan has been added to your cart`,
    });
  };

  const plans = [
    { 
      title: "Daily", 
      price: "$6.99", 
      duration: "24-hour access",
      features: [
        "Aimbot",
        "ESP Wallhack", 
        "No Recoil",
        "No Spread",
        "Radar Hack",
        "Anti-Ban Protection",
        "24-hour access"
      ],
      bgColor: "bg-dark-surface",
      borderColor: "border-gray-700",
      buttonColor: "bg-gradient-to-r from-purple-500 to-purple-600"
    },
    { 
      title: "Monthly", 
      price: "$26.99", 
      duration: "30-day continuous access",
      features: [
        "Aimbot",
        "ESP Wallhack", 
        "No Recoil",
        "No Spread",
        "Radar Hack",
        "Anti-Ban Protection",
        "30-day continuous access"
      ],
      bgColor: "bg-dark-surface",
      borderColor: "border-2 border-purple-500",
      buttonColor: "bg-gradient-to-r from-purple-500 to-purple-600",
      isBestValue: true
    },
    { 
      title: "Weekly", 
      price: "$17.99", 
      duration: "7-day access",
      features: [
        "Aimbot",
        "ESP Wallhack", 
        "No Recoil",
        "No Spread",
        "Radar Hack",
        "Anti-Ban Protection",
        "7-day access"
      ],
      bgColor: "bg-dark-surface",
      borderColor: "border-gray-700",
      buttonColor: "bg-gradient-to-r from-purple-500 to-purple-600"
    }
  ];

  return (
    <section id="ios" className="py-16" data-testid="section-ios">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h3 className="text-4xl font-bold mb-4 flex items-center justify-center">
            <i className="fab fa-apple text-gray-300 mr-4 text-5xl"></i>
            iOS Cheats
          </h3>
          <p className="text-gray-400 text-lg">🍏 FREE FIRE AZRON CHEATS IOS</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`${plan.bgColor} rounded-2xl p-6 ${plan.borderColor} hover:border-purple-500/70 transition-all text-center relative`}
              data-testid={`card-ios-plan-${plan.title.toLowerCase()}`}
            >
              {plan.isBestValue && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-purple-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                  Best Value
                </div>
              )}
              
              <h4 className={`text-2xl font-bold text-white mb-4 ${plan.isBestValue ? 'mt-2' : ''}`}>
                {plan.title}
              </h4>
              
              <div className="text-4xl font-bold text-white mb-6" data-testid={`text-price-${plan.title.toLowerCase()}`}>
                {plan.price}
              </div>

              <ul className="space-y-3 mb-8 text-left">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-gray-300" data-testid={`feature-${index}-${featureIndex}`}>
                    <i className="fas fa-check text-green-400 mr-3 text-sm"></i>
                    <span className={feature.includes('Aimbot') || feature.includes('ESP') || feature.includes('No Recoil') || feature.includes('No Spread') || feature.includes('Radar') || feature.includes('Anti-Ban') ? 'text-blue-400' : ''}>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                onClick={() => handleAddToCart(plan)}
                className={`w-full ${plan.buttonColor} py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-purple-500/25 transition-all text-white`}
                data-testid={`button-purchase-${plan.title.toLowerCase()}`}
              >
                Add to Cart
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
