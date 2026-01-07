'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import styles from './Hero.module.css';

export default function Hero() {
    const [query, setQuery] = useState('');
    const router = useRouter();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (query.trim()) {
            router.push(`/search?q=${encodeURIComponent(query)}`);
        }
    };

    return (
        <section className={styles.hero}>
            <div className={styles.background}>
                <div className={styles.overlay} />
            </div>

            <div className={`container ${styles.content}`}>
                <h1 className={styles.title}>
                    Discover the best food<br />
                    <span className="text-gradient">near you.</span>
                </h1>
                <p className={styles.subtitle}>
                    Your guide to the finest restaurants in India.
                </p>

                <form onSubmit={handleSearch} className={styles.searchForm}>
                    <input
                        type="text"
                        placeholder="Search for restaurants, cuisine, or a dish..."
                        className={styles.input}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <button type="submit" className={styles.button}>
                        Search
                    </button>
                </form>
            </div>
        </section>
    );
}
