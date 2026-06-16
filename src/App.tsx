import { useEffect, useState } from 'react';
import styles from './App.module.css';
import { fetchProducts } from './api';
import type { Product } from './types';
import ProductCard from './components/ProductCard';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cart, setCart] = useState<Record<number, number>>({});

  const totalItems = Object.values(cart).reduce((sum, qty) => sum + qty, 0);

  function addToCart(product: Product) {
    setCart(prev => ({ ...prev, [product.id]: (prev[product.id] ?? 0) + 1 }));
  }

  function removeFromCart(product: Product) {
    setCart(prev => {
      const { [product.id]: _, ...rest } = prev;
      return rest;
    });
  }

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className={styles.app}>
      <div className={styles.header}>
        <h1>Catalogo Streaming</h1>
        {totalItems > 0 && (
          <span className={styles.cartLabel}>
            Carrello: <strong>{totalItems}</strong> {totalItems === 1 ? 'articolo' : 'articoli'}
          </span>
        )}
      </div>

      {loading && <p>Caricamento…</p>}
      {error && (
        <p className={styles.error}>
          Errore: {error} — controlla che il backend giri su http://localhost:3000
          con <code>GET /api/products</code> implementato (Lab 1).
        </p>
      )}

      <div className={styles.grid}>
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            quantity={cart[p.id] ?? 0}
            onAddToCart={addToCart}
            onRemoveFromCart={removeFromCart}
          />
        ))}
      </div>
    </main>
  );
}
