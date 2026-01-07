import Image from 'next/image';
import Link from 'next/link';
import { Restaurant } from '@/types';
import styles from './RestaurantCard.module.css';

interface Props {
    data: Restaurant;
}

export default function RestaurantCard({ data }: Props) {
    return (
        <Link href={`/restaurant/${data.id}`} className={styles.card}>
            <div className={styles.imageWrapper}>
                <Image
                    src={data.image}
                    alt={data.name}
                    fill
                    className={styles.image}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className={styles.rating}>{data.rating} ★</div>
            </div>
            <div className={styles.content}>
                <div className={styles.header}>
                    <h3 className={styles.name}>{data.name}</h3>
                    <span className={styles.price}>{data.costForTwo}</span>
                </div>
                <p className={styles.cuisine}>{data.cuisine.join(", ")}</p>
                <div className={styles.footer}>
                    <span className={styles.location}>{data.city}</span>
                    <span className={styles.time}>{data.deliveryTime}</span>
                </div>
            </div>
        </Link>
    );
}
