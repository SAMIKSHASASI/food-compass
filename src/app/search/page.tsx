import { searchRestaurants } from '@/lib/api';
import RestaurantCard from '@/components/RestaurantCard';
import styles from './page.module.css';

interface Props {
    searchParams: Promise<{ q?: string }>;
}

export default async function SearchPage({ searchParams }: Props) {
    const { q } = await searchParams;
    const query = q || '';
    const results = await searchRestaurants(query);

    return (
        <div className={`container ${styles.page}`}>
            <div className={styles.header}>
                <h1 className={styles.title}>
                    Search results for <span className="text-gradient">"{query}"</span>
                </h1>
                <p className={styles.subtitle}>{results.length} restaurants found</p>
            </div>

            {results.length > 0 ? (
                <div className={styles.grid}>
                    {results.map((r) => (
                        <RestaurantCard key={r.id} data={r} />
                    ))}
                </div>
            ) : (
                <div className={styles.empty}>
                    <p>No restaurants found. Try searching for "Mumbai" or "Pizza".</p>
                </div>
            )}
        </div>
    );
}
