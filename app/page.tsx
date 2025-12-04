export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="font-playfair text-2xl font-bold tracking-wider">ÉLÉGANCE</h1>
          <div className="hidden md:flex space-x-8">
            <a href="#fragrances" className="text-sm tracking-wide hover:text-gold transition-colors">FRAGRANCES</a>
            <a href="#collections" className="text-sm tracking-wide hover:text-gold transition-colors">COLLECTIONS</a>
            <a href="#story" className="text-sm tracking-wide hover:text-gold transition-colors">OUR STORY</a>
            <a href="#contact" className="text-sm tracking-wide hover:text-gold transition-colors">CONTACT</a>
          </div>
          <button className="text-sm tracking-wide hover:text-gold transition-colors">CART (0)</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541643600914-78b084683601?w=1600')] bg-cover bg-center opacity-20"></div>
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <div className="mb-6">
            <div className="inline-block border-t border-b border-gold py-2 px-8 mb-8">
              <p className="text-sm tracking-[0.3em] text-gold font-light">LUXURY PERFUMES</p>
            </div>
          </div>
          <h2 className="font-playfair text-6xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
            Discover Your
            <br />
            <span className="text-gold">Signature Scent</span>
          </h2>
          <p className="font-cormorant text-xl md:text-2xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            Immerse yourself in a world of exquisite fragrances, crafted from the finest ingredients
            and designed to captivate the senses.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-black text-white px-10 py-4 tracking-widest text-sm hover:bg-gold hover:text-black transition-all duration-300 transform hover:scale-105">
              EXPLORE COLLECTION
            </button>
            <button className="border-2 border-black text-black px-10 py-4 tracking-widest text-sm hover:border-gold hover:text-gold transition-all duration-300">
              LEARN MORE
            </button>
          </div>
        </div>
      </section>

      {/* Featured Collections */}
      <section id="collections" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-gold tracking-[0.3em] text-sm mb-4">FEATURED COLLECTIONS</p>
            <h3 className="font-playfair text-4xl md:text-5xl font-bold mb-4">Timeless Elegance</h3>
            <p className="font-cormorant text-lg text-gray-600 max-w-2xl mx-auto">
              Each fragrance tells a story, carefully composed to evoke emotion and create lasting memories
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Product Card 1 */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden bg-gray-100 aspect-[3/4] mb-4">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-100 to-gray-200 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-48 bg-gradient-to-b from-amber-200 to-amber-300 opacity-60 rounded-t-full"></div>
                </div>
              </div>
              <h4 className="font-playfair text-2xl font-semibold mb-2">Midnight Rose</h4>
              <p className="text-gray-600 mb-2 font-cormorant">Eau de Parfum</p>
              <p className="text-gold font-semibold">$185</p>
            </div>

            {/* Product Card 2 */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden bg-gray-100 aspect-[3/4] mb-4">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-gray-200 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-48 bg-gradient-to-b from-blue-200 to-blue-300 opacity-60 rounded-t-full"></div>
                </div>
              </div>
              <h4 className="font-playfair text-2xl font-semibold mb-2">Ocean Breeze</h4>
              <p className="text-gray-600 mb-2 font-cormorant">Eau de Toilette</p>
              <p className="text-gold font-semibold">$165</p>
            </div>

            {/* Product Card 3 */}
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden bg-gray-100 aspect-[3/4] mb-4">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-gray-200 group-hover:scale-110 transition-transform duration-500"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-48 bg-gradient-to-b from-purple-200 to-purple-300 opacity-60 rounded-t-full"></div>
                </div>
              </div>
              <h4 className="font-playfair text-2xl font-semibold mb-2">Velvet Oud</h4>
              <p className="text-gray-600 mb-2 font-cormorant">Extrait de Parfum</p>
              <p className="text-gold font-semibold">$245</p>
            </div>
          </div>
        </div>
      </section>

      {/* Signature Experience */}
      <section className="py-24 px-6 bg-black text-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gold tracking-[0.3em] text-sm mb-4">BESPOKE SERVICE</p>
            <h3 className="font-playfair text-4xl md:text-5xl font-bold mb-6">Create Your Signature</h3>
            <p className="font-cormorant text-lg text-gray-300 mb-8 leading-relaxed">
              Experience the art of personalized perfumery. Our master perfumers work with you
              to create a unique fragrance that reflects your personality and style. From the
              initial consultation to the final blend, every step is tailored to you.
            </p>
            <button className="border-2 border-gold text-gold px-8 py-3 tracking-widest text-sm hover:bg-gold hover:text-black transition-all duration-300">
              BOOK CONSULTATION
            </button>
          </div>
          <div className="relative h-96 bg-gradient-to-br from-gold/20 to-transparent rounded-lg flex items-center justify-center">
            <div className="text-center">
              <div className="w-48 h-64 mx-auto bg-gradient-to-b from-gold/30 to-gold/10 rounded-t-full mb-6"></div>
              <p className="font-playfair text-2xl">Your Unique Creation</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section id="story" className="py-24 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gold tracking-[0.3em] text-sm mb-4">EST. 1985</p>
          <h3 className="font-playfair text-4xl md:text-5xl font-bold mb-8">A Legacy of Excellence</h3>
          <p className="font-cormorant text-xl text-gray-700 mb-6 leading-relaxed">
            For over three decades, Élégance has been at the forefront of luxury perfumery.
            Our commitment to quality, artistry, and innovation has made us a trusted name
            among fragrance connoisseurs worldwide.
          </p>
          <p className="font-cormorant text-xl text-gray-700 leading-relaxed">
            Each bottle represents countless hours of expertise, sourcing the rarest ingredients
            from around the globe, and a dedication to creating scents that transcend time.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-6 border-2 border-gold rounded-full flex items-center justify-center">
              <span className="text-3xl">✦</span>
            </div>
            <h4 className="font-playfair text-2xl font-semibold mb-4">Artisan Crafted</h4>
            <p className="text-gray-600 font-cormorant leading-relaxed">
              Every fragrance is meticulously crafted by master perfumers with decades of experience
            </p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-6 border-2 border-gold rounded-full flex items-center justify-center">
              <span className="text-3xl">✦</span>
            </div>
            <h4 className="font-playfair text-2xl font-semibold mb-4">Rare Ingredients</h4>
            <p className="text-gray-600 font-cormorant leading-relaxed">
              We source only the finest natural essences from the world's most exclusive regions
            </p>
          </div>
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-6 border-2 border-gold rounded-full flex items-center justify-center">
              <span className="text-3xl">✦</span>
            </div>
            <h4 className="font-playfair text-2xl font-semibold mb-4">Timeless Design</h4>
            <p className="text-gray-600 font-cormorant leading-relaxed">
              Our bottles are works of art, designed to be treasured long after the scent is gone
            </p>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 px-6 bg-gradient-to-br from-gray-900 to-black text-white">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="font-playfair text-4xl font-bold mb-4">Join Our Circle</h3>
          <p className="font-cormorant text-lg text-gray-300 mb-8">
            Be the first to discover new fragrances and exclusive offers
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-6 py-3 bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-gold"
            />
            <button className="bg-gold text-black px-8 py-3 tracking-widest text-sm hover:bg-dark-gold transition-colors">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h4 className="font-playfair text-2xl font-bold mb-4">ÉLÉGANCE</h4>
              <p className="text-gray-400 text-sm font-cormorant">
                Crafting timeless fragrances since 1985
              </p>
            </div>
            <div>
              <h5 className="font-semibold mb-4 tracking-wider text-sm">SHOP</h5>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-gold transition-colors">Women's Fragrances</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Men's Fragrances</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Unisex Collection</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Gift Sets</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4 tracking-wider text-sm">COMPANY</h5>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-gold transition-colors">Our Story</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Sustainability</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-gold transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4 tracking-wider text-sm">CONTACT</h5>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>contact@elegance.com</li>
                <li>+1 (555) 123-4567</li>
                <li className="pt-4">
                  <div className="flex space-x-4">
                    <a href="#" className="hover:text-gold transition-colors">IG</a>
                    <a href="#" className="hover:text-gold transition-colors">FB</a>
                    <a href="#" className="hover:text-gold transition-colors">TW</a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <p>&copy; 2024 Élégance. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
