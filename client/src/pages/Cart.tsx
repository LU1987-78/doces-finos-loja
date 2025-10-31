import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { Trash2, Plus, Minus, ArrowLeft, MessageCircle } from "lucide-react";
import { toast } from "sonner";

export default function Cart() {
  const [, navigate] = useLocation();
  const { items, removeItem, updateQuantity, total, clearCart } = useCart();
  const { user } = useAuth();

  const handleSendToWhatsApp = () => {
    if (!user) {
      toast.error("Faça login para fazer pedidos");
      navigate("/login");
      return;
    }

    if (items.length === 0) {
      toast.error("Seu carrinho está vazio");
      return;
    }

    // Construir mensagem do pedido
    let message = `*Novo Pedido - Doces Finos*\n\n`;
    message += `*Cliente:* ${user.name}\n`;
    message += `*Telefone:* ${user.phone}\n`;
    message += `*Email:* ${user.email}\n\n`;
    message += `*Itens do Pedido:*\n`;

    items.forEach((item) => {
      message += `• ${item.name} x${item.quantity} - R$ ${(item.price * item.quantity).toFixed(2)}\n`;
    });

    message += `\n*Total:* R$ ${total.toFixed(2)}\n\n`;
    message += `Obrigado! Confirme seu pedido.`;

    // Número do WhatsApp (substitua pelo seu número real)
    const phoneNumber = "5511999999999"; // Formato: 55 + DDD + número
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

    // Abrir WhatsApp
    window.open(whatsappURL, "_blank");

    // Limpar carrinho após envio
    toast.success("Pedido enviado! Aguarde a confirmação no WhatsApp");
    clearCart();
    navigate("/");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
        {/* Header */}
        <header className="sticky top-0 z-50 bg-white shadow-md">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="text-3xl">🍫</div>
              <h1 className="text-2xl font-bold text-purple-700">Doces Finos</h1>
            </div>
            <Button
              onClick={() => navigate("/")}
              variant="outline"
              className="flex items-center gap-2"
            >
              <ArrowLeft size={18} />
              Voltar
            </Button>
          </div>
        </header>

        {/* Empty Cart */}
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="text-6xl mb-4">🛒</div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Carrinho Vazio</h2>
          <p className="text-gray-600 mb-8">Você ainda não adicionou nenhum produto</p>
          <Button
            onClick={() => navigate("/")}
            className="bg-purple-600 hover:bg-purple-700 px-8 py-3"
          >
            Voltar ao Catálogo
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="text-3xl">🍫</div>
            <h1 className="text-2xl font-bold text-purple-700">Doces Finos</h1>
          </div>
          <Button
            onClick={() => navigate("/")}
            variant="outline"
            className="flex items-center gap-2"
          >
            <ArrowLeft size={18} />
            Voltar
          </Button>
        </div>
      </header>

      {/* Cart Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items List */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Seu Carrinho</h2>

            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-lg shadow-md p-6 flex gap-4 items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-24 h-24 object-cover rounded-lg"
                  />

                  <div className="flex-grow">
                    <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
                    <p className="text-purple-600 font-semibold">
                      R$ {item.price.toFixed(2)}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="text-gray-600 hover:text-gray-800 transition"
                    >
                      <Minus size={18} />
                    </button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="text-gray-600 hover:text-gray-800 transition"
                    >
                      <Plus size={18} />
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-800">
                      R$ {(item.price * item.quantity).toFixed(2)}
                    </p>
                    <button
                      onClick={() => {
                        removeItem(item.id);
                        toast.success("Produto removido");
                      }}
                      className="text-red-500 hover:text-red-700 transition mt-2 flex items-center gap-1"
                    >
                      <Trash2 size={18} />
                      Remover
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-8 sticky top-24">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Resumo do Pedido</h3>

              <div className="space-y-4 mb-6 pb-6 border-b border-gray-200">
                <div className="flex justify-between text-gray-700">
                  <span>Subtotal</span>
                  <span>R$ {total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-700">
                  <span>Frete</span>
                  <span className="text-green-600 font-semibold">Grátis</span>
                </div>
              </div>

              <div className="flex justify-between text-2xl font-bold text-gray-800 mb-8">
                <span>Total</span>
                <span className="text-purple-600">R$ {total.toFixed(2)}</span>
              </div>

              {user ? (
                <div className="space-y-4">
                  <div className="bg-blue-50 p-4 rounded-lg mb-4">
                    <p className="text-sm text-blue-800">
                      <strong>Cliente:</strong> {user.name}
                    </p>
                    <p className="text-sm text-blue-800">
                      <strong>Telefone:</strong> {user.phone}
                    </p>
                  </div>

                  <Button
                    onClick={handleSendToWhatsApp}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition"
                  >
                    <MessageCircle size={20} />
                    Enviar Pedido via WhatsApp
                  </Button>

                  <Button
                    onClick={() => {
                      clearCart();
                      navigate("/");
                    }}
                    variant="outline"
                    className="w-full"
                  >
                    Continuar Comprando
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <p className="text-sm text-yellow-800">
                      Faça login para finalizar seu pedido
                    </p>
                  </div>
                  <Button
                    onClick={() => navigate("/login")}
                    className="w-full bg-purple-600 hover:bg-purple-700"
                  >
                    Fazer Login
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
