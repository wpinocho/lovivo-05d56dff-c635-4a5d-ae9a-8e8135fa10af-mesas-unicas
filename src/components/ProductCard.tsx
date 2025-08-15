import React from 'react';
import { Star, ShoppingCart } from 'lucide-react';
import { Product } from '@/types/product';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    console.log('Adding product to cart:', product.name);
    addToCart(product);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow duration-200">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover rounded-t-lg"
        />
        {product.originalPrice && (
          <Badge className="absolute top-2 left-2 bg-red-500">
            Oferta
          </Badge>
        )}
        {!product.inStock && (
          <Badge className="absolute top-2 right-2 bg-gray-500">
            Agotado
          </Badge>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
            {product.name}
          </h3>
          <Badge variant="outline" className="ml-2 text-xs">
            {product.category}
          </Badge>
        </div>

        <p className="text-sm text-gray-600 mb-2 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center mb-2">
          <div className="flex items-center">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="ml-1 text-sm text-gray-600">
              {product.rating} ({product.reviews} reseñas)
            </span>
          </div>
        </div>

        <div className="text-sm text-gray-500 mb-3">
          <p><strong>Material:</strong> {product.material}</p>
          <p><strong>Dimensiones:</strong> {product.dimensions}</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="text-lg text-gray-500 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <Button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            size="sm"
            className="flex items-center space-x-1"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>{product.inStock ? 'Agregar' : 'Agotado'}</span>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;