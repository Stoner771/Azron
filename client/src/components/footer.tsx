import azronLogo from "@assets/755010605629e0ab18d7df7497652053_1755190618297.webp";

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-darker border-t border-gray-800 py-12" data-testid="footer">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src={azronLogo} 
                alt="AZRON Logo" 
                className="w-10 h-10 rounded-lg" 
                data-testid="img-footer-logo"
              />
              <div>
                <h4 className="text-xl font-bold text-electric-blue">AZRON Cheats</h4>
                <p className="text-gray-400 text-sm">🐲 Premium Gaming Solutions</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4 max-w-md" data-testid="text-footer-description">
              Your trusted partner for safe, undetectable, and powerful Free Fire cheats. 
              Join thousands of satisfied users who dominate the battlefield with our premium solutions.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="bg-blue-600 w-10 h-10 rounded-lg flex items-center justify-center hover:bg-blue-500 transition-colors"
                data-testid="link-discord-footer"
              >
                <i className="fab fa-discord text-white"></i>
              </a>
              <a 
                href="#" 
                className="bg-blue-500 w-10 h-10 rounded-lg flex items-center justify-center hover:bg-blue-400 transition-colors"
                data-testid="link-telegram-footer"
              >
                <i className="fab fa-telegram text-white"></i>
              </a>
              <a 
                href="#" 
                className="bg-red-600 w-10 h-10 rounded-lg flex items-center justify-center hover:bg-red-500 transition-colors"
                data-testid="link-youtube-footer"
              >
                <i className="fab fa-youtube text-white"></i>
              </a>
            </div>
          </div>

          <div>
            <h5 className="text-lg font-bold text-white mb-4">Products</h5>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button 
                  onClick={() => scrollToSection('android')}
                  className="hover:text-electric-blue transition-colors"
                  data-testid="link-android-footer"
                >
                  Android Cheats
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('pc')}
                  className="hover:text-electric-blue transition-colors"
                  data-testid="link-pc-footer"
                >
                  PC Cheats
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('ios')}
                  className="hover:text-electric-blue transition-colors"
                  data-testid="link-ios-footer"
                >
                  iOS Cheats
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h5 className="text-lg font-bold text-white mb-4">Support</h5>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="#" className="hover:text-electric-blue transition-colors" data-testid="link-contact">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-electric-blue transition-colors" data-testid="link-installation">
                  Installation Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-electric-blue transition-colors" data-testid="link-faq">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-electric-blue transition-colors" data-testid="link-refund">
                  Refund Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400" data-testid="text-footer-copyright">
            © 2024 AZRON Cheats. All rights reserved. | 
            <span className="text-electric-blue"> For educational purposes only</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
