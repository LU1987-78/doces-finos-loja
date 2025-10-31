import { useState } from "react";
import { ShoppingCart, LogOut, LogIn, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAuth } from "@/contexts/AuthContext";
import { useCart } from "@/contexts/CartContext";
import { useLocation } from "wouter";
import { toast } from "sonner";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const products: Product[] = [
  {
    id: "1",
    name: "Brigadeiro Gourmet",
    description: "Brigadeiro artesanal com chocolate belga",
    price: 5.5,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop",
    category: "Brigadeiro",
  },
  {
    id: "2",
    name: "Trufa de Chocolate",
    description: "Trufa premium com recheio de ganache",
    price: 6.0,
    image: "https://images.unsplash.com/photo-1599599810694-b5ac4dd87352?w=400&h=400&fit=crop",
    category: "Trufa",
  },
  {
    id: "3",
    name: "Beijinho de Coco",
    description: "Doce tradicional com coco ralado",
    price: 4.5,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop",
    category: "Tradicional",
  },
  {
    id: "4",
    name: "Olho de Sogra",
    description: "Doce com ameixa e chocolate",
    price: 5.0,
    image: "https://images.unsplash.com/photo-1599599810694-b5ac4dd87352?w=400&h=400&fit=crop",
    category: "Tradicional",
  },
  {
    id: "5",
    name: "Macarons Coloridos",
    description: "Macarons franceses em várias cores",
    price: 7.5,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop",
    category: "Francês",
  },
  {
    id: "6",
    name: "Torta de Chocolate",
    description: "Torta gourmet com chocolate premium",
    price: 45.0,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&h=400&fit=crop",
    category: "Torta",
  },
];

export default function Home() {
  const [, navigate] = useLocation();
  const { user, logout } = useAuth();
  const { addItem, items } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");

  const categories = ["Todos", ...Array.from(new Set(products.map((p) => p.category)))];

  const filteredProducts =
    selectedCategory === "Todos"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  const handleAddToCart = (product: Product) => {
    if (!user) {
      toast.error("Faça login para adicionar itens ao carrinho");
      navigate("/login");
      return;
    }

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
    });

    toast.success(`${product.name} adicionado ao carrinho!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="text-3xl">🍫</div>
            <h1 className="text-2xl font-bold text-purple-700">Doces Finos</h1>
          </div>

          <nav className="hidden md:flex gap-6 items-center">
            <button
              onClick={() => setSelectedCategory("Todos")}
              className="text-gray-700 hover:text-purple-700 font-medium transition"
            >
              Catálogo
            </button>
            <button
              onClick={() => navigate("/cart")}
              className="relative text-gray-700 hover:text-purple-700 transition"
            >
              <ShoppingCart size={24} />
              {items.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {items.length}
                </span>
              )}
            </button>

            {user ? (
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-700">{user.name}</span>
                <Button
                  onClick={() => {
                    logout();
                    toast.success("Desconectado com sucesso");
                  }}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2"
                >
                  <LogOut size={16} />
                  Sair
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => navigate("/login")}
                className="bg-purple-600 hover:bg-purple-700 flex items-center gap-2"
              >
                <LogIn size={16} />
                Login
              </Button>
            )}
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-3">
            <button onClick={() => navigate("/cart")} className="relative">
              <ShoppingCart size={24} />
              {items.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {items.length}
                </span>
              )}
            </button>
            {user ? (
              <Button
                onClick={() => {
                  logout();
                  toast.success("Desconectado com sucesso");
                }}
                variant="outline"
                size="sm"
              >
                Sair
              </Button>
            ) : (
              <Button onClick={() => navigate("/login")} size="sm">
                Login
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Doces Finos Artesanais</h2>
          <p className="text-lg md:text-xl opacity-90">
            Delícias feitas com amor e ingredientes premium
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedCategory === category
                  ? "bg-purple-600 text-white"
                  : "bg-white text-gray-700 border border-gray-300 hover:border-purple-600"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col"
            >
              <div className="relative overflow-hidden bg-gray-200 h-64">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                />
                <button className="absolute top-3 right-3 bg-white rounded-full p-2 hover:bg-pink-100 transition">
                  <Heart size={20} className="text-pink-600" />
                </button>
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <div className="mb-2">
                  <span className="text-xs font-semibold text-purple-600 uppercase">
                    {product.category}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4 flex-grow">{product.description}</p>

                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-purple-600">
                    R$ {product.price.toFixed(2)}
                  </span>
                  <Button
                    onClick={() => handleAddToCart(product)}
                    className="bg-purple-600 hover:bg-purple-700 flex items-center gap-2"
                  >
                    <ShoppingCart size={18} />
                    Adicionar
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12 mt-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h4 className="text-lg font-bold mb-4">Doces Finos</h4>
              <p className="text-gray-400">Doces artesanais feitos com amor e qualidade premium.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Contato</h4>
              <p className="text-gray-400">Email: contato@docesfinos.com</p>
              <p className="text-gray-400">WhatsApp: (11) 99999-9999</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Redes Sociais</h4>
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-white transition">
                  Instagram
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition">
                  Facebook
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Doces Finos. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
