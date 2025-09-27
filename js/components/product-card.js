const { useState } = React;

function ProductCard({ product, onSelect }) {
  const [imageError, setImageError] = useState(false);

  const handleImageError = () => {
    setImageError(true);
  };

  return React.createElement('div', { 
    className: 'product-card', 
    onClick: () => onSelect(product.id) 
  },
    React.createElement('img', { 
      src: imageError ? 'https://via.placeholder.com/300x200?text=Image+Not+Found' : product.thumbnail, 
      alt: product.title, 
      className: 'product-image',
      onError: handleImageError
    }),
    React.createElement('div', { className: 'product-info' },
      React.createElement('h3', { className: 'product-title' }, product.title),
      React.createElement('div', { className: 'product-price' }, Utils.formatPrice(product.price)),
      React.createElement('div', { className: 'product-rating' },
        Utils.createStarElements(product.rating),
        React.createElement('span', null, `(${product.rating})`)
      ),
      React.createElement('div', { 
        className: product.stock > 0 ? 'in-stock' : 'out-of-stock' 
      }, product.stock > 0 ? 'In Stock' : 'Out of Stock'),
      React.createElement('div', { className: 'product-categories' },
        product.category.split('-').map((cat, index) =>
          React.createElement('span', { 
            key: index, 
            className: 'category-tag' 
          }, Utils.capitalize(cat.trim()))
        )
      )
    )
  );
}