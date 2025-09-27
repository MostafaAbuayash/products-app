const Utils = {
  formatPrice: (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  },

  renderStars: (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push('<span class="rating-stars">★</span>');
    }
    
    if (hasHalfStar) {
      stars.push('<span class="rating-stars">½</span>');
    }
    
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push('<span class="rating-stars" style="color: #ddd">★</span>');
    }
    
    return stars.join('');
  },

  createStarElements: (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push(React.createElement('span', { 
        key: i, 
        className: 'rating-stars' 
      }, '★'));
    }
    
    if (hasHalfStar) {
      stars.push(React.createElement('span', { 
        key: 'half', 
        className: 'rating-stars' 
      }, '½'));
    }
    
    const emptyStars = 5 - stars.length;
    for (let i = 0; i < emptyStars; i++) {
      stars.push(React.createElement('span', { 
        key: `empty-${i}`, 
        className: 'rating-stars', 
        style: { color: '#ddd' } 
      }, '★'));
    }
    
    return stars;
  },

  capitalize: (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
};