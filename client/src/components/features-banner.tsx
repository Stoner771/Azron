export default function FeaturesBanner() {
  return (
    <section className="py-8 bg-dark-surface border-y border-gray-800" data-testid="section-features-banner">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap justify-center items-center space-y-4 md:space-y-0 md:space-x-12 text-center">
          <div className="flex items-center space-x-2" data-testid="feature-safe">
            <i className="fas fa-shield-alt text-green-400 text-xl"></i>
            <span className="text-gray-300">100% Safe & Undetectable</span>
          </div>
          <div className="flex items-center space-x-2" data-testid="feature-support">
            <i className="fas fa-clock text-electric-blue text-xl"></i>
            <span className="text-gray-300">24/7 Support</span>
          </div>
          <div className="flex items-center space-x-2" data-testid="feature-updates">
            <i className="fas fa-sync-alt text-purple-400 text-xl"></i>
            <span className="text-gray-300">Auto Updates</span>
          </div>
          <div className="flex items-center space-x-2" data-testid="feature-users">
            <i className="fas fa-users text-yellow-400 text-xl"></i>
            <span className="text-gray-300">10,000+ Happy Users</span>
          </div>
        </div>
      </div>
    </section>
  );
}
