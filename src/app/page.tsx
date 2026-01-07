import Hero from '@/components/Hero';
import RestaurantCard from '@/components/RestaurantCard';
import { getTrendingRestaurants } from '@/lib/api';
import styles from './page.module.css';

export default async function Home() {
  const trending = await getTrendingRestaurants();

  return (
    <main>
      <Hero />

      <section className={`container ${styles.section}`}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Trending this week</h2>
          <p className={styles.sectionSubtitle}>Most loved restaurants near you</p>
        </div>

        <div className={styles.grid}>
          {trending.map((restaurant) => (
            <RestaurantCard key={restaurant.id} data={restaurant} />
          ))}
        </div>
      </section>

      <section className={`container ${styles.section}`}>
        <div className={styles.collections}>
          <div className={styles.collectionCard}>
            <h3>Best of Delhi NCR</h3>
            <p>From Chandni Chowk to Cyber Hub</p>
          </div>
          <div className={styles.collectionCard} style={{ background: 'linear-gradient(135deg, #4f46e5, #ec4899)' }}>
            <h3>Great Cafes</h3>
            <p>Coffee, books, and vibes</p>
          </div>
        </div>
      </section>
    </main>
  );
}
