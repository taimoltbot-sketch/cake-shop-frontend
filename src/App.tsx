import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { ProductGrid } from './components/ProductGrid'
import { Footer } from './components/Footer'

function App() {
  return (
    <div className="min-h-screen bg-secondary">
      <Navbar />
      <Hero />
      <ProductGrid />
      <section id="about" className="py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
               <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745a30bf?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="About Us" 
                className="rounded-2xl shadow-xl w-full h-[400px] object-cover"
              />
            </div>
            <div className="md:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold text-accent mb-6">About CakeShop</h2>
              <p className="text-gray-600 text-lg mb-6">
                Founded in 2020, CakeShop began with a simple mission: to spread happiness through delicious, high-quality cakes. 
                We believe that every celebration deserves a centerpiece that tastes as good as it looks.
              </p>
              <p className="text-gray-600 text-lg">
                Our team of expert bakers uses only the freshest local ingredients to create edible art that you'll remember long after the last bite.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-accent mb-8">Get In Touch</h2>
          <p className="text-gray-600 mb-8">Have a question or want to place a custom order? We'd love to hear from you!</p>
          <form className="space-y-4 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Name</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" placeholder="Your Name" />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Email</label>
                <input type="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" placeholder="your@email.com" />
              </div>
            </div>
            <div>
              <label className="block text-gray-700 mb-2">Message</label>
              <textarea className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary h-32" placeholder="Tell us about your dream cake..."></textarea>
            </div>
            <button className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-opacity-90 transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default App
