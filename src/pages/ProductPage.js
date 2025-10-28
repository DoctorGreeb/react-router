import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import styles from './ProductPage.module.css';

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const visualRating = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    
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
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`https://fakestoreapi.com/products/${id}`);
        
        if (!response.ok) {
          throw new Error(`Product not found! Status: ${response.status}`);
        }
        
        const result = await response.json();
        setProduct(result);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching product:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItemIndex = cart.findIndex(item => item.id === product.id);
    
    if (existingItemIndex >= 0) {
      cart[existingItemIndex].quantity += quantity;
    } else {
      cart.push({
        ...product,
        quantity: quantity
      });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`Товар "${product.title}" добавлен в корзину!`);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  if (loading) return (
    <div className={styles.loadingContainer}>
      <div className={styles.spinner}></div>
      <p>Загружаем информацию о товаре...</p>
    </div>
  );

  if (error) return (
    <div className={styles.errorContainer}>
      <h2>Ошибка</h2>
      <p>{error}</p>
      <Link to="/" className={styles.backButton}>← Вернуться к товарам</Link>
    </div>
  );

  if (!product) return (
    <div className={styles.errorContainer}>
      <h2>Товар не найден</h2>
      <p>Извините, запрашиваемый товар не существует.</p>
      <Link to="/" className={styles.backButton}>← Вернуться к товарам</Link>
    </div>
  );

  return (
    <div className={styles.productPage}>
      <div className={styles.breadcrumbs}>
        <Link to="/">Главная</Link>
        <span> / </span>
        <span className={styles.currentProduct}>{product.title.slice(0, 30)}...</span>
      </div>

      <Link to="/" className={styles.backButton}>← Назад к товарам</Link>
      
      <div className={styles.productContainer}>
        <div className={styles.productGallery}>
          <div className={styles.mainImage}>
            <img 
              src={product.image} 
              alt={product.title} 
              className={styles.productImage}
            />
          </div>
        </div>
        
        <div className={styles.productDetails}>
          <h1 className={styles.productTitle}>{product.title}</h1>
          
          <div className={styles.ratingSection}>
            <span className={styles.ratingStars}>
              {visualRating(product.rating?.rate || 0)}
            </span>
            <span className={styles.ratingText}>
              {product.rating?.rate || 0}/5 ({product.rating?.count || 0} отзывов)
            </span>
          </div>

          <div className={styles.priceSection}>
            <span className={styles.currentPrice}>${product.price}</span>
          </div>

          <div className={styles.productInfo}>
            <div className={styles.infoItem}>
              <strong>Категория:</strong>
              <span className={styles.categoryBadge}>{product.category}</span>
            </div>
            <div className={styles.infoItem}>
              <strong>Артикул:</strong>
              <span>#{product.id}</span>
            </div>
          </div>

          <div className={styles.descriptionSection}>
            <h3>Описание товара</h3>
            <p className={styles.productDescription}>{product.description}</p>
          </div>

          <div className={styles.purchaseSection}>
            <div className={styles.quantitySelector}>
              <label>Количество:</label>
              <div className={styles.quantityControls}>
                <button 
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                >-</button>
                <span>{quantity}</span>
                <button 
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= 10}
                >+</button>
              </div>
            </div>

            <div className={styles.productActions}>
              <button 
                className={styles.cartButton}
                onClick={handleAddToCart}
              >
                Добавить в корзину
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;