import ProductCard from "./product-card";

export default function AndroidSection() {
  const handlePurchase = (product: string) => {
    alert(`Payment integration coming soon! Contact support for manual purchase of ${product}.`);
  };

  const products = [
    {
      title: "💎 Location Lock",
      price: "₹500",
      duration: "2 Months Access",
      features: [
        "📍 One Location Only",
        "📌 Works only in selected location",
        "✅ Stable & Safe Performance",
        "🛡 100% Main ID Safe",
        "📱 Non-Root Needed"
      ],
      badge: { text: "SAFE", color: "green" },
      buttonColor: "bg-gradient-to-r from-electric-blue to-neon-blue",
      borderColor: "hover:border-electric-blue"
    },
    {
      title: "💎 Aimbot Pack",
      price: "₹600", 
      duration: "20 Days Access",
      features: [
        "🎯 Aimbot + Adjustable FOV",
        "👁 ESP (Enemies, Loot & More)",
        "🛡 Anti-Ban Protection",
        "📱 Non-Root Needed"
      ],
      badge: { text: "POPULAR", color: "purple" },
      buttonColor: "bg-gradient-to-r from-purple-500 to-pink-500",
      borderColor: "hover:border-purple-500"
    },
    {
      title: "💎 AimKill Pack",
      price: "₹799",
      duration: "20 Days Access", 
      features: [
        "💀 AimKill (Instant Elimination)",
        "⚡ Speed Hack",
        "👁 ESP (Full Visibility)",
        "♾ Unlimited Matches & Wins",
        "🛡 Main ID Safe + Anti-Ban"
      ],
      buttonColor: "bg-gradient-to-r from-yellow-500 to-orange-500 text-black",
      isPremium: true
    }
  ];

  return (
    <section id="android" className="py-16" data-testid="section-android">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h3 className="text-4xl font-bold mb-4 flex items-center justify-center">
            <i className="fab fa-android text-green-400 mr-4 text-5xl"></i>
            Android Cheats
          </h3>
          <p className="text-gray-400 text-lg">Non-root solutions for maximum safety and compatibility</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <ProductCard
              key={index}
              title={product.title}
              price={product.price}
              duration={product.duration}
              features={product.features}
              badge={product.badge}
              buttonColor={product.buttonColor}
              borderColor={product.borderColor}
              isPremium={product.isPremium}
              onPurchase={() => handlePurchase(product.title)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
