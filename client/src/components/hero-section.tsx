export default function HeroSection() {
  const scrollToProducts = () => {
    const element = document.getElementById('android');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative z-10 container mx-auto px-6 py-16 text-center" data-testid="section-hero">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-electric-blue via-white to-neon-blue bg-clip-text text-transparent">
          Premium Free Fire Cheats
        </h2>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto" data-testid="text-hero-description">
          Dominate the battlefield with our advanced, undetectable cheats for Android, PC, and iOS. 
          100% safe, professionally developed, and constantly updated.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <button 
            onClick={scrollToProducts}
            className="bg-gradient-to-r from-electric-blue to-neon-blue px-8 py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:shadow-electric-blue/30 transition-all transform hover:scale-105"
            data-testid="button-view-products"
          >
            <i className="fas fa-download mr-2"></i>View Products
          </button>
          <button 
            className="border-2 border-electric-blue text-electric-blue px-8 py-4 rounded-xl font-bold text-lg hover:bg-electric-blue hover:text-black transition-all"
            data-testid="button-contact-support"
          >
            <i className="fab fa-telegram mr-2"></i>Contact Support
          </button>
        </div>
      </div>
    </div>
  );
}
