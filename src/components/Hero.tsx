export const Hero = () => {
  return (
    <div className="bg-secondary py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-4xl md:text-6xl font-bold text-accent mb-6">
            Sweet Moments, <br />
            <span className="text-primary">Baked with Love</span>
          </h1>
          <p className="text-gray-600 text-lg mb-8 max-w-lg">
            Experience the finest handcrafted cakes made from premium ingredients. Perfect for birthdays, weddings, or just a sweet treat.
          </p>
          <div className="flex space-x-4">
            <button className="bg-accent text-white px-8 py-3 rounded-full hover:bg-opacity-90 transition-colors">
              Shop Now
            </button>
            <button className="border-2 border-accent text-accent px-8 py-3 rounded-full hover:bg-accent hover:text-white transition-colors">
              Custom Order
            </button>
          </div>
        </div>
        <div className="md:w-1/2 relative">
           <img 
            src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
            alt="Delicious Cake" 
            className="rounded-2xl shadow-xl w-full object-cover h-[400px]"
          />
        </div>
      </div>
    </div>
  );
};
