import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Minus, Plus, ShoppingBag } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import OrderModal from '@/components/cart/OrderModal';

const Cart = () => {
  const { language, t } = useLanguage();
  const { items, removeFromCart, updateQuantity, totalPrice } = useCart();
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price);
  };

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-md mx-auto text-center animate-fade-in-up">
            <div className="h-24 w-24 rounded-full bg-secondary flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="h-12 w-12 text-muted-foreground" />
            </div>
            <h1 className="font-display text-2xl font-bold mb-4">
              {t('cart.empty')}
            </h1>
            <Link to="/products">
              <Button>{t('products.viewAll')}</Button>
            </Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 md:py-12">
        <h1 className="font-display text-2xl md:text-3xl font-bold mb-8 animate-fade-in-up">
          {t('cart.title')}
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, index) => (
              <div
                key={item.id}
                className="flex gap-4 p-4 bg-card rounded-xl elegant-shadow animate-fade-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-24 h-32 rounded-lg overflow-hidden flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.name[language]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-semibold truncate">
                    {item.name[language]}
                  </h3>
                  <p className="text-primary font-semibold mt-1">
                    {formatPrice(item.price)} {t('common.sum')}
                  </p>
                  <div className="flex items-center gap-3 mt-3">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() =>
                        updateQuantity(item.id, item.quantity - 1)
                      }
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center font-medium">
                      {item.quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() =>
                        updateQuantity(item.id, item.quantity + 1)
                      }
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
                <div className="flex flex-col items-end justify-between">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-muted-foreground hover:text-destructive"
                    onClick={() => removeFromCart(item.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                  <p className="font-semibold">
                    {formatPrice(item.price * item.quantity)} {t('common.sum')}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-xl elegant-shadow p-6 sticky top-24 animate-fade-in-right">
              <h2 className="font-display text-xl font-semibold mb-4">
                {t('cart.total')}
              </h2>
              <div className="space-y-3 pb-4 border-b border-border">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground truncate max-w-[60%]">
                      {item.name[language]} x{item.quantity}
                    </span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center pt-4 mb-6">
                <span className="font-semibold">{t('products.total')}:</span>
                <span className="font-display text-2xl font-bold text-primary">
                  {formatPrice(totalPrice)} {t('common.sum')}
                </span>
              </div>
              <Button
                className="w-full"
                size="lg"
                onClick={() => setIsOrderModalOpen(true)}
              >
                {t('cart.placeOrder')}
              </Button>
            </div>
          </div>
        </div>
      </div>

      <OrderModal
        open={isOrderModalOpen}
        onOpenChange={setIsOrderModalOpen}
      />
    </Layout>
  );
};

export default Cart;
