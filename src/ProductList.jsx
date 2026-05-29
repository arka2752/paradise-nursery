import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

const ProductList = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const plantsArray = [
    {
        category: "Air Purifying Plants",
        plants: [
            {
                name: "Snake Plant",
                image: "https://images.unsplash.com/photo-1593482892290-f54927ae2b7e?auto=format&fit=crop&q=80&w=600",
                description: "Produces oxygen at night, improving air quality.",
                cost: "$15"
            },
            {
                name: "Spider Plant",
                image: "https://images.unsplash.com/photo-1618220179428-22790b46a016?auto=format&fit=crop&q=80&w=600",
                description: "Filters formaldehyde and xylene from the air.",
                cost: "$12"
            },
            {
                name: "Peace Lily",
                image: "https://images.unsplash.com/photo-1593696954577-ab3d39317b97?auto=format&fit=crop&q=80&w=600",
                description: "Removes mold spores and purifies the air.",
                cost: "$18"
            }
        ]
    },
    {
        category: "Low Light Plants",
        plants: [
            {
                name: "ZZ Plant",
                image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?auto=format&fit=crop&q=80&w=600",
                description: "Thrives in low light and requires minimal watering.",
                cost: "$22"
            },
            {
                name: "Cast Iron Plant",
                image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?auto=format&fit=crop&q=80&w=600",
                description: "Hardy plant that tolerates low light and neglect.",
                cost: "$20"
            },
            {
                name: "Pothos",
                image: "https://images.unsplash.com/photo-1598539961915-040bb3be3f69?auto=format&fit=crop&q=80&w=600",
                description: "Tolerates low light and is easy to care for.",
                cost: "$14"
            }
        ]
    },
    {
        category: "Succulents",
        plants: [
            {
                name: "Aloe Vera",
                image: "https://images.unsplash.com/photo-1596547609652-9fc5d8d428ce?auto=format&fit=crop&q=80&w=600",
                description: "Succulent with healing properties.",
                cost: "$10"
            },
            {
                name: "Jade Plant",
                image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?auto=format&fit=crop&q=80&w=600",
                description: "Succulent with thick, fleshy leaves.",
                cost: "$16"
            },
            {
                name: "Echeveria",
                image: "https://images.unsplash.com/photo-1508269720683-11884dc49767?auto=format&fit=crop&q=80&w=600",
                description: "Rosette-forming succulent with colorful leaves.",
                cost: "$8"
            }
        ]
    }
  ];

  const handleAddToCart = (plant) => {
    const numericCost = parseFloat(plant.cost.replace('$', ''));
    dispatch(addItem({ ...plant, cost: numericCost }));
  };

  return (
    <div className="page-container">
      {plantsArray.map((category, index) => (
        <div key={index} className="product-category">
          <h2 className="category-title">{category.category}</h2>
          <div className="product-grid">
            {category.plants.map((plant, plantIndex) => {
              const isAdded = cartItems.some(item => item.name === plant.name);
              return (
                <div key={plantIndex} className="product-card">
                  <img src={plant.image} alt={plant.name} className="product-image" />
                  <div className="product-info">
                    <h3 className="product-name">{plant.name}</h3>
                    <p className="product-price">{plant.cost}</p>
                    <button 
                      className="add-to-cart-btn" 
                      onClick={() => handleAddToCart(plant)}
                      disabled={isAdded}
                    >
                      {isAdded ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
