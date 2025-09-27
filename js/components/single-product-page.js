const { useState, useEffect } = React;

function SingleProductPage({ productId, onBack }) {
  const [product, setProduct] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (productId) {
      fetchProduct();
    }
  }, [productId]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`https://dummyjson.com/products/${productId}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setProduct(data);
    } catch (error) {
      console.error('Error fetching product:', error);
      setError('Failed to load product details. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return React.createElement('div', { className: 'loading' }, 'Loading product details...');
  }

  if (error) {
    return React.createElement('div', null,
      React.createElement('a', { 
        className: 'back-button', 
        onClick: onBack 
      }, '← Back to Products'),
      React.createElement('div', { 
        style: { textAlign: 'center', padding: '40px', color: '#e74c3c' } 
      },
        error,
        React.createElement('div', { style: { marginTop: '20px' } },
          React.createElement('button', { onClick: fetchProduct }, 'Try Again')
        )
      )
    );
  }

  if (!product) {
    return React.createElement('div', null,
      React.createElement('a', { 
        className: 'back-button', 
        onClick: onBack 
      }, '← Back to Products'),
      React.createElement('div', null, 'Product not found.')
    );
  }

  return React.createElement('div', null,
    React.createElement('a', { 
      className: 'back-button', 
      onClick: onBack 
    }, '← Back to Products'),
    
    React.createElement('div', { className: 'single-product' },
      React.createElement('div', { className: 'product-header' },
        React.createElement('div', { className: 'product-gallery' },
          React.createElement('img', {
            src: product.images[selectedImageIndex],
            alt: product.title,
            className: 'main-image',
            onClick: () => setShowModal(true)
          }),
          React.createElement('div', { className: 'thumbnail-container' },
            product.images.map((image, index) =>
              React.createElement('img', {
                key: index,
                src: image,
                alt: `${product.title} ${index + 1}`,
                className: `thumbnail ${index === selectedImageIndex ? 'active' : ''}`,
                onClick: () => setSelectedImageIndex(index)
              })
            )
          )
        ),
        
        React.createElement('div', { className: 'product-details' },
          React.createElement('h1', { className: 'product-title-large' }, product.title),
          React.createElement('div', { className: 'product-price-large' }, Utils.formatPrice(product.price)),
          React.createElement('div', { className: 'product-rating' },
            Utils.createStarElements(product.rating),
            React.createElement('span', null, `(${product.rating} out of 5)`)
          ),
          React.createElement('div', { 
            className: product.stock > 0 ? 'in-stock' : 'out-of-stock' 
          }, product.stock > 0 ? 'In Stock' : 'Out of Stock'),
          
          React.createElement('p', { className: 'product-description' }, product.description),
          
          React.createElement('div', { className: 'product-specs' },
            React.createElement('h3', null, 'Product Details'),
            React.createElement('div', { className: 'spec-item' },
              React.createElement('span', { className: 'spec-label' }, 'Brand:'),
              React.createElement('span', null, product.brand)
            ),
            React.createElement('div', { className: 'spec-item' },
              React.createElement('span', { className: 'spec-label' }, 'Category:'),
              React.createElement('span', null, Utils.capitalize(product.category))
            ),
            React.createElement('div', { className: 'spec-item' },
              React.createElement('span', { className: 'spec-label' }, 'Dimensions:'),
              React.createElement('span', null, 
                `${product.dimensions?.width || 'N/A'} x ${product.dimensions?.height || 'N/A'} x ${product.dimensions?.depth || 'N/A'}`)
            ),
            React.createElement('div', { className: 'spec-item' },
              React.createElement('span', { className: 'spec-label' }, 'Weight:'),
              React.createElement('span', null, product.weight || 'N/A')
            ),
            React.createElement('div', { className: 'spec-item' },
              React.createElement('span', { className: 'spec-label' }, 'Warranty:'),
              React.createElement('span', null, product.warrantyInformation || 'N/A')
            )
          )
        )
      ),
      
      React.createElement('div', { className: 'reviews-section' },
        React.createElement('h2', null, 'Customer Reviews'),
        product.reviews && product.reviews.length > 0 ? 
          product.reviews.map((review, index) =>
            React.createElement('div', { key: index, className: 'review-item' },
              React.createElement('div', { className: 'reviewer-name' }, review.reviewerName),
              React.createElement('div', { className: 'review-rating' },
                Utils.createStarElements(review.rating)
              ),
              React.createElement('p', null, review.comment)
            )
          )
        : React.createElement('p', null, 'No reviews available for this product.')
      )
    ),
    
    showModal && React.createElement(Modal, {
      image: product.images[selectedImageIndex],
      title: product.title,
      onClose: () => setShowModal(false)
    })
  );
}

// Modal Component
function Modal({ image, title, onClose }) {
  return React.createElement('div', { 
    className: 'modal', 
    onClick: onClose 
  },
    React.createElement('div', { 
      className: 'modal-content', 
      onClick: (e) => e.stopPropagation() 
    },
      React.createElement('button', { 
        className: 'close-modal', 
        onClick: onClose 
      }, '×'),
      React.createElement('img', {
        src: image,
        alt: title,
        className: 'modal-image'
      })
    )
  );
}