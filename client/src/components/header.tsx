import { useState } from "react";
import azronLogo from "@assets/755010605629e0ab18d7df7497652053_1755190618297.webp";
import CartButton from "./cart-button";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header className="relative overflow-hidden" data-testid="header">
      <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/20 via-neon-blue/10 to-transparent"></div>
      <nav className="relative z-10 container mx-auto px-6 py-4" data-testid="nav-main">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img 
              src={azronLogo} 
              alt="AZRON Logo" 
              className="w-12 h-12 rounded-lg" 
              data-testid="img-logo"
            />
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-electric-blue to-neon-blue bg-clip-text text-transparent">
                AZRON Cheats
              </h1>
              <p className="text-sm text-gray-400">🐲 Premium Gaming Solutions</p>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <button 
              onClick={() => scrollToSection('android')}
              className="text-gray-300 hover:text-electric-blue transition-colors"
              data-testid="link-android"
            >
              Android
            </button>
            <button 
              onClick={() => scrollToSection('pc')}
              className="text-gray-300 hover:text-electric-blue transition-colors"
              data-testid="link-pc"
            >
              PC
            </button>
            <button 
              onClick={() => scrollToSection('ios')}
              className="text-gray-300 hover:text-electric-blue transition-colors"
              data-testid="link-ios"
            >
              iOS
            </button>
            <CartButton />
            <button 
              className="bg-gradient-to-r from-electric-blue to-neon-blue px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-electric-blue/25 transition-all"
              data-testid="button-discord"
            >
              <i className="fab fa-discord mr-2"></i>Discord
            </button>
          </div>
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            <i className="fas fa-bars text-2xl"></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-4" data-testid="menu-mobile">
            <button 
              onClick={() => scrollToSection('android')}
              className="block text-gray-300 hover:text-electric-blue transition-colors"
              data-testid="link-android-mobile"
            >
              Android
            </button>
            <button 
              onClick={() => scrollToSection('pc')}
              className="block text-gray-300 hover:text-electric-blue transition-colors"
              data-testid="link-pc-mobile"
            >
              PC
            </button>
            <button 
              onClick={() => scrollToSection('ios')}
              className="block text-gray-300 hover:text-electric-blue transition-colors"
              data-testid="link-ios-mobile"
            >
              iOS
            </button>
            <button 
              className="bg-gradient-to-r from-electric-blue to-neon-blue px-6 py-2 rounded-lg font-semibold hover:shadow-lg hover:shadow-electric-blue/25 transition-all"
              data-testid="button-discord-mobile"
            >
              <i className="fab fa-discord mr-2"></i>Discord
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
