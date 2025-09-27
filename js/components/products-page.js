const { useState, useEffect } = React;

function ProductsPage({ onProductSelect }) {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filters, setFilters] = useState({
    category: '',
    minPrice: '',
    maxPrice: '',
    minRating: '',
    search: ''
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filters, products]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('https://dummyjson.com/products');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setProducts(data.products);
      
      // Extract unique categories
      const uniqueCategories = [...new Set(data.products.map(product => product.category))];
      setCategories(uniqueCategories);
    } catch (error) {
      console.error('Error fetching products:', error);
      setError('Failed to load products. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...products];

    if (filters.search) {
      filtered = filtered.filter(product => 
        product.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        product.description.toLowerCase().includes(filters.search.toLowerCase()) ||
        product.brand.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    if (filters.category) {
      filtered = filtered.filter(product => product.category === filters.category);
    }

    if (filters.minPrice) {
      filtered = filtered.filter(product => product.price >= parseFloat(filters.minPrice));
    }

    if (filters.maxPrice) {
      filtered = filtered.filter(product => product.price <= parseFloat(filters.maxPrice));
    }

    if (filters.minRating) {
      filtered = filtered.filter(product => product.rating >= parseFloat(filters.minRating));
    }

    setFilteredProducts(filtered);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      minPrice: '',
      maxPrice: '',
      minRating: '',
      search: ''
    });
  };

  if (loading) {
    return React.createElement('div', { className: 'loading' }, 'Loading products...');
  }

  if (error) {
    return React.createElement('div', { 
      style: { textAlign: 'center', padding: '40px' } 
    },
      React.createElement('div', { 
        style: { color: '#e74c3c', marginBottom: '20px' } 
      }, error),
      React.createElement('button', { onClick: fetchProducts }, 'Try Again')
    );
  }

  return React.createElement('div', null,
    React.createElement('h1', null, 'All Products'),
    
    React.createElement('div', { className: 'filter-section' },
      React.createElement('h2', null, 'Filter Products'),
      
      React.createElement('div', { className: 'filter-group' },
        React.createElement('div', null,
          React.createElement('label', { htmlFor: 'search' }, 'Search:'),
          React.createElement('input', {
            type: 'text',
            id: 'search',
            name: 'search',
            value: filters.search,
            onChange: handleFilterChange,
            placeholder: 'Search products...'
          })
        ),
        
        React.createElement('div', null,
          React.createElement('label', { htmlFor: 'category' }, 'Category:'),
          React.createElement('select', {
            id: 'category',
            name: 'category',
            value: filters.category,
            onChange: handleFilterChange
          },
            React.createElement('option', { value: '' }, 'All Categories'),
            categories.map(category =>
              React.createElement('option', { 
                key: category, 
                value: category 
              }, Utils.capitalize(category))
            )
          )
        ),
        
        React.createElement('div', null,
          React.createElement('label', { htmlFor: 'minPrice' }, 'Min Price:'),
          React.createElement('input', {
            type: 'number',
            id: 'minPrice',
            name: 'minPrice',
            value: filters.minPrice,
            onChange: handleFilterChange,
            placeholder: '0',
            min: '0'
          })
        ),
        
        React.createElement('div', null,
          React.createElement('label', { htmlFor: 'maxPrice' }, 'Max Price:'),
          React.createElement('input', {
            type: 'number',
            id: 'maxPrice',
            name: 'maxPrice',
            value: filters.maxPrice,
            onChange: handleFilterChange,
            placeholder: '1000',
            min: '0'
          })
        ),
        
        React.createElement('div', null,
          React.createElement('label', { htmlFor: 'minRating' }, 'Min Rating:'),
          React.createElement('select', {
            id: 'minRating',
            name: 'minRating',
            value: filters.minRating,
            onChange: handleFilterChange
          },
            React.createElement('option', { value: '' }, 'Any Rating'),
            React.createElement('option', { value: '4' }, '4+ Stars'),
            React.createElement('option', { value: '3' }, '3+ Stars'),
            React.createElement('option', { value: '2' }, '2+ Stars'),
            React.createElement('option', { value: '1' }, '1+ Stars')
          )
        ),
        
        React.createElement('button', { onClick: clearFilters }, 'Clear Filters')
      )
    ),
    
    React.createElement('div', { className: 'products-grid' },
      filteredProducts.map(product =>
        React.createElement(ProductCard, {
          key: product.id,
          product: product,
          onSelect: onProductSelect
        })
      )
    ),
    
    filteredProducts.length === 0 && products.length > 0 &&
      React.createElement('div', { 
        style: { textAlign: 'center', padding: '40px' } 
      }, 'No products match your filters. Try adjusting your criteria.')
  );
}