import { Button } from "@/components/ui/button";

export default function IOSSection() {
  const handlePurchase = (plan: string) => {
    alert(`Payment integration coming soon! Contact support for manual purchase of ${plan}.`);
  };

  const plans = [
    { duration: "🔑 1 Day", price: "$5.00", description: "Quick Trial Access", color: "blue", bgColor: "bg-gradient-to-r from-blue-500 to-blue-600" },
    { duration: "🔑 7 Days", price: "$15.00", description: "Weekly Access", color: "purple", bgColor: "bg-gradient-to-r from-purple-500 to-purple-600", isPopular: true },
    { duration: "🔑 31 Days", price: "$25.00", description: "Monthly Access", color: "green", bgColor: "bg-gradient-to-r from-green-500 to-green-600" }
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

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`bg-dark-surface rounded-2xl p-6 border ${plan.isPopular ? 'border-2 border-purple-500/50 hover:border-purple-500' : 'border-gray-800 hover:border-' + plan.color + '-500/50'} transition-all text-center ${plan.isPopular ? 'relative' : ''}`}
              data-testid={`card-ios-plan-${plan.duration.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-purple-500 text-white px-4 py-1 rounded-full text-sm font-bold">
                  POPULAR
                </div>
              )}
              <h4 className={`text-2xl font-bold text-${plan.color}-400 mb-4 ${plan.isPopular ? 'mt-2' : ''}`}>
                {plan.duration}
              </h4>
              <div className="text-3xl font-bold text-white mb-2" data-testid={`text-price-${plan.duration.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
                {plan.price}
              </div>
              <div className="text-gray-400 mb-6">{plan.description}</div>
              <Button
                onClick={() => handlePurchase(plan.duration)}
                className={`w-full ${plan.bgColor} py-3 rounded-xl font-bold hover:shadow-lg hover:shadow-${plan.color}-500/25 transition-all`}
                data-testid={`button-purchase-${plan.duration.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
              >
                Purchase Now
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
