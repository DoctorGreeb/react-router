import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './MainContent.module.css';

const urlApi = 'https://fakestoreapi.com/products';

const FetchApi = () => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const visualRating = (rating) => {
    const stars = [];
    const fullStars = Math.round(rating);
    
    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push('★');
      } else {
        stars.push('☆');
      }
    }
    return stars.join('');
  };

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const response = await fetch(urlApi);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className={styles.fetchApiContainer}>
      {loading && <p className={styles.loading}>Loading...</p>}
      {error && <p className={styles.error}>Error: {error}</p>}
      
      <div className={styles.cardsItems}>
        <h2>Товары ({data.length} позиций)</h2>
        <div className={styles.cardsContainer}>
          {data.map((product) => (
            <div key={product.id} className={styles.card}>
              <h3>{product.title}</h3>
              <Link 
                to={`/product/${product.id}`} 
                className={styles.button}
              >
                Посмотреть
              </Link>
              <p><strong>Рейтинг:</strong> {visualRating(product.rating?.rate || 0)}</p>
              <div className={styles.imageContainer}>
                <img 
                  src={product.image} 
                  alt={product.title} 
                  className={styles.productImage} 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export { FetchApi };