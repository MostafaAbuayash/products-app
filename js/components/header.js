const { useState } = React;

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return React.createElement('header', null,
    React.createElement('div', { className: 'header-content' },
      React.createElement('div', { className: 'logo' }, 'ProductShowcase'),
      
      React.createElement('button', {
        className: 'mobile-menu-btn',
        onClick: () => setIsMenuOpen(!isMenuOpen),
        style: {
          display: 'none',
          background: 'none',
          border: 'none',
          color: 'white',
          fontSize: '1.5rem',
          cursor: 'pointer'
        }
      }, '☰'),
      
      React.createElement('nav', { 
        className: isMenuOpen ? 'nav-open' : '',
        style: isMenuOpen ? { display: 'block' } : {}
      },
        React.createElement('ul', null,
          React.createElement('li', null, 
            React.createElement('a', { 
              href: '#', 
              onClick: () => setIsMenuOpen(false) 
            }, 'Home')
          ),
          React.createElement('li', null, 
            React.createElement('a', { 
              href: '#', 
              onClick: () => setIsMenuOpen(false) 
            }, 'Products')
          ),
          React.createElement('li', null, 
            React.createElement('a', { 
              href: '#', 
              onClick: () => setIsMenuOpen(false) 
            }, 'About')
          ),
          React.createElement('li', null, 
            React.createElement('a', { 
              href: '#', 
              onClick: () => setIsMenuOpen(false) 
            }, 'Contact')
          )
        )
      )
    )
  );
}