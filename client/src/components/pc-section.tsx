import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/cart-store";
import { useToast } from "@/hooks/use-toast";
import type { CartItem } from "@shared/cart-schema";

export default function PCSection() {
  const { addItem } = useCartStore();
  const { toast } = useToast();

  const handleAddToCart = (plan: any) => {
    const cartItem: CartItem = {
      id: `pc-${plan.duration.toLowerCase().replace(' ', '-')}`,
      title: `PC Cheats - ${plan.duration}`,
      price: plan.priceINR,
      platform: "pc",
      duration: plan.duration,
      features: [
        "AIMSILENT & AIMBOT Functions", 
        "BRUTAL MENU Features", 
        "ESP Functions", 
        "EXTRA & SUPPORT Tools",
        "32 & 64 BIT Emulator Support"
      ],
      quantity: 1
    };
    
    addItem(cartItem);
    toast({
      title: "Added to Cart",
      description: `PC Cheats ${plan.duration} has been added to your cart`,
    });
  };

  const pricingPlans = [
    { duration: "1 Day", priceINR: "₹120", priceUSD: "$2", color: "electric-blue", bgColor: "bg-electric-blue", textColor: "text-black" },
    { duration: "3 Days", priceINR: "₹350", priceUSD: "$4.8", color: "purple", bgColor: "bg-purple-500", textColor: "text-white" },
    { duration: "Monthly", priceINR: "₹1500", priceUSD: "$18", color: "green", bgColor: "bg-green-500", textColor: "text-black" },
    { duration: "Lifetime", priceINR: "₹5999", priceUSD: "$70", color: "yellow", bgColor: "bg-gradient-to-r from-yellow-500 to-orange-500", textColor: "text-black", isBest: true }
  ];

  const featureSections = [
    {
      title: "AIMBOT FUNCTIONS",
      icon: "fas fa-crosshairs",
      color: "red-400",
      features: [
        "AIMSILENT", "AIMSILENT 360", "AIMSILENT LITE", "AIMBOT INTERNAL", "AIMBOT(RAGE/HEX)",
        "SHAKE KILL", "IGNORE KNOCK", "AIM FOV ADJUSTABLE", "SMOOTHNESS ADJUSTABLE", "AIM DISTANCE ADJUSTABLE"
      ]
    },
    {
      title: "BRUTAL MENU", 
      icon: "fas fa-fire",
      color: "orange-400",
      features: [
        "SPEED HACK(GLITCH FIXED)", "CAMERA RIGHT", "GHOST HACK(AUTO/MANUAL)", "NO RECOIL", "VISION HACK",
        "ENEMY TELEPORT V1", "UP PLAYER(HIGH POWER)", "DOUBLE GUN", "TELEKILL", "FREEZE KILL",
        "GHOST HACK DELAY UPTO 10 SECS", "BLACK SKY"
      ]
    },
    {
      title: "ESP FUNCTIONS",
      icon: "fas fa-eye", 
      color: "electric-blue",
      features: [
        "DRAW FOV", "ESP LINE", "ESP BOX(FILL/HALF/FULL/NONE)", "ESP INFO", "ESP SKELETON",
        "ESP NAME", "ESP HEALTH BAR", "ESP WEAPON", "ESP MINI MAP"
      ]
    },
    {
      title: "EXTRA & SUPPORT",
      icon: "fas fa-cogs",
      color: "green-400", 
      features: ["ANTICHEAT", "GHOST HACK LOAD", "BRUTAL LOAD", "STREAMER MODE", "PIN TO TOP"]
    }
  ];

  return (
    <section id="pc" className="py-16 bg-dark-surface" data-testid="section-pc">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h3 className="text-4xl font-bold mb-4 flex items-center justify-center">
            <i className="fas fa-desktop text-electric-blue mr-4 text-5xl"></i>
            PC Cheats
          </h3>
          <p className="text-gray-400 text-lg">Advanced emulator support with brutal features</p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Pricing Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {pricingPlans.map((plan, index) => (
              <div 
                key={index}
                className={`bg-darker rounded-xl p-6 text-center border ${plan.isBest ? 'border-2 border-yellow-500 relative overflow-hidden' : 'border-gray-700'} hover:border-${plan.color}/50 transition-all`}
                data-testid={`card-pc-plan-${plan.duration.toLowerCase().replace(' ', '-')}`}
              >
                {plan.isBest && (
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-yellow-500 to-orange-500 text-black text-xs font-bold py-1 text-center">
                    BEST VALUE
                  </div>
                )}
                <h5 className={`text-xl font-bold text-${plan.color} mb-2 ${plan.isBest ? 'mt-4' : ''}`}>
                  {plan.duration}
                </h5>
                <div className="text-2xl font-bold text-white mb-1" data-testid={`text-price-${plan.duration.toLowerCase().replace(' ', '-')}`}>
                  {plan.priceINR}
                </div>
                <div className="text-gray-400 text-sm">{plan.priceUSD}</div>
                <Button
                  onClick={() => handleAddToCart(plan)}
                  className={`w-full mt-4 ${plan.bgColor} ${plan.textColor} py-2 rounded-lg font-semibold hover:opacity-80 transition-all`}
                  data-testid={`button-buy-${plan.duration.toLowerCase().replace(' ', '-')}`}
                >
                  Add to Cart
                </Button>
              </div>
            ))}
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featureSections.map((section, sectionIndex) => (
              <div key={sectionIndex} className="bg-darker rounded-xl p-6" data-testid={`feature-section-${section.title.toLowerCase().replace(/\s+/g, '-')}`}>
                <h5 className={`text-xl font-bold text-${section.color} mb-4 flex items-center`}>
                  <i className={`${section.icon} mr-2`}></i>
                  {section.title}
                </h5>
                <ul className="space-y-2 text-sm text-gray-300">
                  {section.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center" data-testid={`feature-${sectionIndex}-${featureIndex}`}>
                      <i className={`fas fa-caret-right text-${section.color} mr-2`}></i>
                      {feature}
                    </li>
                  ))}
                </ul>
                {section.title === "EXTRA & SUPPORT" && (
                  <div className="border-t border-gray-700 pt-4 mt-4">
                    <h6 className="text-sm font-bold text-purple-400 mb-2">SUPPORTED EMULATORS:</h6>
                    <ul className="space-y-1 text-xs text-gray-400">
                      <li data-testid="emulator-32bit">
                        <i className="fas fa-check text-green-400 mr-2"></i>32 BIT EMULATOR
                      </li>
                      <li data-testid="emulator-64bit">
                        <i className="fas fa-check text-green-400 mr-2"></i>64 BIT EMULATOR
                      </li>
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
