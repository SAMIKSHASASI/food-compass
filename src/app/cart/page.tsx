'use client';

import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect } from 'react';
import styles from './page.module.css';

export default function CartPage() {
    const { cart, removeFromCart, totalAmount, clearCart } = useCart();
    const { user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!user) {
            router.push('/login');
        }
    }, [user, router]);

    const handleCheckout = () => {
        // Simulate order placement
        clearCart();
        router.push('/order-success');
    };

    if (!cart.length) {
        return (
            <div className={`container ${styles.emptyContainer}`}>
                <h1>Your Cart is Empty</h1>
                <p>Looks like you haven't added anything yet.</p>
                <Link href="/search" className="btn btn-primary">Explore Restaurants</Link>
            </div>
        );
    }

    return (
        <div className={`container ${styles.container}`}>
            <h1 className={styles.title}>Your Cart</h1>

            <div className={styles.grid}>
                <div className={styles.cartList}>
                    {cart.map((item) => (
                        <div key={item.id} className={styles.cartItem}>
                            <div className={styles.itemImage}>
                                <Image src={item.image} alt={item.name} fill style={{ objectFit: 'cover' }} />
                            </div>
                            <div className={styles.itemInfo}>
                                <h3>{item.name}</h3>
                                <p>₹{item.price} x {item.quantity}</p>
                            </div>
                            <div className={styles.itemActions}>
                                <span className={styles.itemTotal}>₹{item.price * item.quantity}</span>
                                <button onClick={() => removeFromCart(item.id)} className={styles.removeBtn}>
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={styles.summary}>
                    <h2>Bill Details</h2>
                    <div className={styles.summaryRow}>
                        <span>Item Total</span>
                        <span>₹{totalAmount}</span>
                    </div>
                    <div className={styles.summaryRow}>
                        <span>Delivery Fee</span>
                        <span>₹40</span>
                    </div>
                    <div className={styles.divider} />
                    <div className={`${styles.summaryRow} ${styles.total}`}>
                        <span>To Pay</span>
                        <span>₹{totalAmount + 40}</span>
                    </div>

                    <button onClick={handleCheckout} className="btn btn-primary" style={{ width: '100%', marginTop: '20px' }}>
                        Place Order
                    </button>
                </div>
            </div>
        </div>
    );
}
