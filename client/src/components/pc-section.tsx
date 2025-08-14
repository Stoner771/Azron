import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/cart-store";
import { useToast } from "@/hooks/use-toast";
import type { CartItem } from "@shared/cart-schema";

export default function PCSection() {
  const { addItem } = useCartStore();
  const { toast } = useToast();

  const handleAddToCart = (product: any, plan: any) => {
    const cartItem: CartItem = {
      id: `${product.id}-${plan.duration.toLowerCase().replace(/[\s\/]/g, '-')}`,
      title: `${product.title} - ${plan.duration}`,
      price: plan.priceINR,
      platform: "pc",
      duration: plan.duration,
      features: product.features,
      quantity: 1
    };
    
    addItem(cartItem);
    toast({
      title: "Added to Cart",
      description: `${product.title} ${plan.duration} has been added to your cart`,
    });
  };

  const pcProducts = [
    {
      id: "pc-cheats",
      title: "PC Cheats",
      description: "Advanced emulator support with brutal features",
      plans: [
        { duration: "1 Day", priceINR: "₹120", priceUSD: "$2", color: "electric-blue", bgColor: "bg-electric-blue", textColor: "text-black" },
        { duration: "3 Days", priceINR: "₹350", priceUSD: "$4.8", color: "purple", bgColor: "bg-purple-500", textColor: "text-white" },
        { duration: "Monthly", priceINR: "₹1500", priceUSD: "$18", color: "green", bgColor: "bg-green-500", textColor: "text-black" },
        { duration: "Lifetime", priceINR: "₹5999", priceUSD: "$70", color: "yellow", bgColor: "bg-gradient-to-r from-yellow-500 to-orange-500", textColor: "text-black", isBest: true }
      ],
      features: [
        "AIMSILENT & AIMBOT Functions", 
        "BRUTAL MENU Features", 
        "ESP Functions", 
        "EXTRA & SUPPORT Tools",
        "32 & 64 BIT Emulator Support"
      ]
    },
    {
      id: "azron-bypass",
      title: "AZRON BYPASS",
      description: "Complete emulator bypass solution with anti-detection",
      plans: [
        { duration: "Weekly / 7 Days", priceINR: "₹750", priceUSD: "$9", color: "red", bgColor: "bg-red-500", textColor: "text-white" },
        { duration: "Monthly / 30 Days", priceINR: "₹1500", priceUSD: "$18", color: "blue", bgColor: "bg-blue-500", textColor: "text-white" },
        { duration: "Lifetime", priceINR: "₹3000", priceUSD: "$35", color: "purple", bgColor: "bg-gradient-to-r from-purple-500 to-pink-500", textColor: "text-white", isBest: true }
      ],
      features: [
        "Bypass AntiVirus",
        "Connect Emulator",
        "ADB Emulator Bypass", 
        "Lobby Bypass",
        "101% Anti Ban",
        "Play With Phone Players",
        "Architecture(32bit/64bit)",
        "Scanner Priority(High/Low)",
        "User Information",
        "Streamer Mode",
        "Pin Always Top",
        "Block/Unblock Internet"
      ]
    },
    {
      id: "azron-external",
      title: "AZRON EXTERNAL PANEL",
      description: "Advanced external aimbot and chams system",
      plans: [
        { duration: "Monthly", priceINR: "₹999", priceUSD: "$12", color: "green", bgColor: "bg-green-500", textColor: "text-white" },
        { duration: "Lifetime", priceINR: "₹1999", priceUSD: "$25", color: "orange", bgColor: "bg-gradient-to-r from-orange-500 to-red-500", textColor: "text-white", isBest: true }
      ],
      features: [
        "Select Aimbot Type (Head/Drag/Neck/Many More)",
        "Activate Aimbot",
        "Sniper Scope & Switch",
        "Sniper Delay Fix & Aim",
        "Sniper Scope Tracking & Location",
        "M82B Switch & Only Red",
        "No Recoil & Head Tracking",
        "Chams Menu & Hologram",
        "Chams Line, 2D, Transparent",
        "Chams Blue, Red, Box, RGB",
        "Aimbot Keybind & Settings",
        "32 & 64 BIT Emulator Support"
      ]
    }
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
          <p className="text-gray-400 text-lg">Advanced emulator support with multiple cheat solutions</p>
        </div>

        <div className="max-w-7xl mx-auto space-y-16">
          {/* Product Sections */}
          {pcProducts.map((product, productIndex) => (
            <div key={product.id} className="bg-darker rounded-2xl p-8 border border-gray-700">
              <div className="text-center mb-8">
                <h4 className="text-3xl font-bold text-electric-blue mb-2">{product.title}</h4>
                <p className="text-gray-400">{product.description}</p>
              </div>

              {/* Pricing Cards for this product */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {product.plans.map((plan, planIndex) => (
                  <div 
                    key={planIndex}
                    className={`bg-dark-surface rounded-xl p-6 text-center border ${plan.isBest ? 'border-2 border-yellow-500 relative overflow-hidden' : 'border-gray-600'} hover:border-${plan.color}/50 transition-all`}
                    data-testid={`card-${product.id}-${plan.duration.toLowerCase().replace(/[\s\/]/g, '-')}`}
                  >
                    {plan.isBest && (
                      <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-yellow-500 to-orange-500 text-black text-xs font-bold py-1 text-center">
                        BEST VALUE
                      </div>
                    )}
                    <h5 className={`text-xl font-bold text-${plan.color} mb-2 ${plan.isBest ? 'mt-4' : ''}`}>
                      {plan.duration}
                    </h5>
                    <div className="text-2xl font-bold text-white mb-1" data-testid={`text-price-${product.id}-${plan.duration.toLowerCase().replace(/[\s\/]/g, '-')}`}>
                      {plan.priceINR}
                    </div>
                    <div className="text-gray-400 text-sm">{plan.priceUSD}</div>
                    <Button
                      onClick={() => handleAddToCart(product, plan)}
                      className={`w-full mt-4 ${plan.bgColor} ${plan.textColor} py-2 rounded-lg font-semibold hover:opacity-80 transition-all`}
                      data-testid={`button-buy-${product.id}-${plan.duration.toLowerCase().replace(/[\s\/]/g, '-')}`}
                    >
                      Add to Cart
                    </Button>
                  </div>
                ))}
              </div>

              {/* Features for this product */}
              <div className="bg-dark-surface rounded-xl p-6">
                <h5 className="text-xl font-bold text-electric-blue mb-4 flex items-center">
                  <i className="fas fa-list mr-2"></i>
                  Features Included
                </h5>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {product.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center text-sm text-gray-300" data-testid={`feature-${product.id}-${featureIndex}`}>
                      <i className="fas fa-check text-green-400 mr-2"></i>
                      {feature}
                    </div>
                  ))}
                </div>
                
                {/* Supported Emulators note */}
                <div className="border-t border-gray-600 pt-4 mt-4">
                  <h6 className="text-sm font-bold text-purple-400 mb-2">SUPPORTED EMULATORS:</h6>
                  <div className="flex gap-6 text-xs text-gray-400">
                    <div data-testid={`emulator-32bit-${product.id}`}>
                      <i className="fas fa-check text-green-400 mr-2"></i>32 BIT EMULATOR
                    </div>
                    <div data-testid={`emulator-64bit-${product.id}`}>
                      <i className="fas fa-check text-green-400 mr-2"></i>64 BIT EMULATOR
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Legacy Features Grid (keeping for reference) */}
          <div className="bg-darker rounded-2xl p-8 border border-gray-700">
            <h4 className="text-2xl font-bold text-center text-electric-blue mb-8">Complete Feature Breakdown</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {featureSections.map((section, sectionIndex) => (
                <div key={sectionIndex} className="bg-dark-surface rounded-xl p-6" data-testid={`feature-section-${section.title.toLowerCase().replace(/\s+/g, '-')}`}>
                  <h5 className={`text-xl font-bold text-${section.color} mb-4 flex items-center`}>
                    <i className={`${section.icon} mr-2`}></i>
                    {section.title}
                  </h5>
                  <ul className="space-y-2 text-sm text-gray-300">
                    {section.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center" data-testid={`feature-breakdown-${sectionIndex}-${featureIndex}`}>
                        <i className={`fas fa-caret-right text-${section.color} mr-2`}></i>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
