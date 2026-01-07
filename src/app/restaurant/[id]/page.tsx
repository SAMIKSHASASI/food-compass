import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getRestaurantById } from '@/lib/api';
import MenuCard from '@/components/MenuCard';
import styles from './page.module.css';

interface Props {
    params: Promise<{ id: string }>;
}

export default async function RestaurantPage({ params }: Props) {
    const { id } = await params;
    const restaurant = await getRestaurantById(id);

    if (!restaurant) {
        notFound();
    }

    return (
        <main className={styles.main}>
            <div className={styles.heroWrapper}>
                <Image
                    src={restaurant.image}
                    alt={restaurant.name}
                    fill
                    className={styles.heroImage}
                    priority
                />
                <div className={styles.heroOverlay} />
                <div className={`container ${styles.heroContent}`}>
                    <h1 className={styles.title}>{restaurant.name}</h1>
                    <p className={styles.meta}>
                        {restaurant.cuisine.join(", ")} • {restaurant.location}
                    </p>
                    <div className={styles.badges}>
                        <span className={styles.rating}>{restaurant.rating} ★</span>
                        <span className={styles.infoBadge}>{restaurant.deliveryTime}</span>
                        <span className={styles.infoBadge}>{restaurant.costForTwo}</span>
                    </div>
                </div>
            </div>

            <div className={`container ${styles.content}`}>
                <div className={styles.menuSection}>
                    <h2 className={styles.menuTitle}>Menu</h2>
                    <div className={styles.menuList}>
                        {restaurant.menu.map((item) => (
                            <MenuCard key={item.id} item={item} />
                        ))}
                    </div>
                </div>

                <aside className={styles.sidebar}>
                    <div className={styles.orderCard}>
                        <h3>Ready to order?</h3>
                        <p>Items you add to the cart will appear here.</p>
                        <a
                            href="/cart"
                            className={`btn btn-primary ${styles.orderButton}`}
                        >
                            View Cart & Checkout
                        </a>
                    </div>
                </aside>
            </div>
        </main>
    );
}
