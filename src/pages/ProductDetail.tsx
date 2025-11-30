import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, ShoppingBag } from 'lucide-react';
import Layout from '@/components/layout/Layout';
import { products } from '@/data/products';
import { useLanguage } from '@/contexts/LanguageContext';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [quantity, setQuantity] = useState(1);

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-16 text-center">
          <p className="text-muted-foreground">{t('common.error')}</p>
          <Link to="/products">
            <Button variant="outline" className="mt-4">
              {t('products.viewAll')}
            </Button>
          </Link>
        </div>
      </Layout>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price);
  };

  const totalPrice = product.price * quantity;

  const handleAddToCart = () => {
    addToCart(product, quantity);
    toast({
      title: '✓',
      description: `${product.name[language]} ${t('products.addToCart')}`,
    });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate(-1)}
          className="mb-6 gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('nav.products')}
        </Button>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image */}
          <div className="animate-fade-in-left">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden elegant-shadow-lg">
              <img
                src={product.image}
                alt={product.name[language]}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Details */}
          <div className="space-y-6 animate-fade-in-right">
            <div>
              <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold mb-2">
                {product.name[language]}
              </h1>
              <p className="text-2xl md:text-3xl font-bold text-primary">
                {formatPrice(product.price)} {t('common.sum')}
              </p>
            </div>

            <div className="space-y-4 py-6 border-y border-border">
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">
                  {t('products.description')}
                </h3>
                <p className="text-foreground leading-relaxed">
                  {product.description[language]}
                </p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-muted-foreground mb-1">
                  {t('products.material')}
                </h3>
                <p className="text-foreground">{product.material[language]}</p>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium">
                  {t('products.quantity')}:
                </span>
                <div className="flex items-center gap-3">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <Minus className="h-4 w-4" />
                  </Button>
                  <span className="w-12 text-center font-semibold text-lg">
                    {quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-secondary/50 rounded-lg">
                <span className="font-medium">{t('products.total')}:</span>
                <span className="font-display text-2xl font-bold text-primary">
                  {formatPrice(totalPrice)} {t('common.sum')}
                </span>
              </div>
            </div>

            <Button
              size="lg"
              className="w-full gap-2"
              onClick={handleAddToCart}
            >
              <ShoppingBag className="h-5 w-5" />
              {t('products.addToCart')}
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetail;
