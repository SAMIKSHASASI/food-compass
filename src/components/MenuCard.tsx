'use client';

import Image from 'next/image';
import { MenuItem } from '@/types';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import styles from './MenuCard.module.css';

interface Props {
    item: MenuItem;
}

export default function MenuCard({ item }: Props) {
    const { addToCart } = useCart();
    const { user } = useAuth();
    const router = useRouter();

    const handleAdd = () => {
        if (!user) {
            router.push('/login');
            return;
        }
        addToCart(item);
    };

    return (
        <div className={styles.card}>
            <div className={styles.info}>
                <div className={styles.header}>
                    <span className={`${styles.vegIcon} ${item.isVeg ? styles.veg : styles.nonVeg}`} />
                    {item.isVeg ? "VEG" : "NON-VEG"}
                </div>
                <h3 className={styles.name}>{item.name}</h3>
                <span className={styles.price}>₹{item.price}</span>
                <p className={styles.description}>{item.description}</p>
            </div>
            <div className={styles.imageWrapper}>
                <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className={styles.image}
                    sizes="(max-width: 768px) 100px, 150px"
                />
                <button onClick={handleAdd} className={styles.addButton}>ADD</button>
            </div>
        </div>
    );
}
