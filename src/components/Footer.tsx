"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 py-12 px-4 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🌱</span>
              <span className="text-2xl font-bold gradient-text">Microgreen</span>
            </div>
            <p className="text-gray-400 max-w-md">
              Bringing the power of micronutrition to your table. Sustainably grown,
              scientifically backed, and delivered fresh to your door.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#products" className="text-gray-400 hover:text-neon-green transition-colors">
                  Our Varieties
                </a>
              </li>
              <li>
                <a href="#benefits" className="text-gray-400 hover:text-neon-green transition-colors">
                  Health Benefits
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-400 hover:text-neon-green transition-colors">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-white mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="Instagram"
              >
                📸
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="Twitter"
              >
                🐦
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label="Facebook"
              >
                👍
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} Microgreen. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm">
            Crafted with 🌱 for a healthier future
          </p>
        </div>
      </div>
    </footer>
  );
}
