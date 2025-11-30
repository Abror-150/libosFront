import { Link } from 'react-router-dom';
import { Product } from '@/contexts/CartContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { language, t } = useLanguage();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('uz-UZ').format(price);
  };

  return (
    <div className="group bg-card rounded-xl overflow-hidden elegant-shadow card-hover">
      <div className="aspect-[3/4] overflow-hidden">
        <img
          src={product.image}
          alt={product.name[language]}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <div className="p-5 space-y-3">
        <h3 className="font-display text-lg font-semibold line-clamp-1 group-hover:text-primary transition-colors">
          {product.name[language]}
        </h3>
        <p className="text-lg font-semibold text-primary">
          {formatPrice(product.price)} {t('common.sum')}
        </p>
        <Link to={`/products/${product.id}`}>
          <Button variant="outline" className="w-full mt-2">
            {t('products.viewDetails')}
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default ProductCard;
