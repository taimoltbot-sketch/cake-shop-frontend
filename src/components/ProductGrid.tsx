import { ProductCard } from './ProductCard';

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: "Classic Strawberry",
    price: "$25.00",
    category: "Fresh Cream",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    name: "Chocolate Delight",
    price: "$28.00",
    category: "Chocolate",
    image: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    name: "Blueberry Cheesecake",
    price: "$30.00",
    category: "Cheesecake",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    name: "Lemon Tart",
    price: "$18.00",
    category: "Tart",
    image: "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80"
  }
];

export const ProductGrid = () => {
  return (
    <section id="products" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-accent mb-4">Our Signature Cakes</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Handcrafted with the finest ingredients to bring joy to your special moments.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {MOCK_PRODUCTS.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
};
