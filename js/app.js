const { useState } = React;

function App() {
    const [currentView, setCurrentView] = useState('products');
    const [selectedProductId, setSelectedProductId] = useState(null);
    
    return React.createElement('div', null,
        React.createElement(Header),
        React.createElement('div', { className: 'container' },
            currentView === 'products' ? 
                React.createElement(ProductsPage, {
                    onProductSelect: (id) => {
                        setSelectedProductId(id);
                        setCurrentView('single-product');
                    }
                })
            : React.createElement(SingleProductPage, {
                productId: selectedProductId,
                onBack: () => setCurrentView('products')
            })
        )
    );
}

ReactDOM.render(React.createElement(App), document.getElementById('root'));