'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import styles from './Navbar.module.css';

export default function Navbar() {
    const { user, logout } = useAuth();
    const { totalItems } = useCart();

    return (
        <nav className={styles.navbar}>
            <div className={`container ${styles.navContainer}`}>
                <Link href="/" className={styles.logo}>
                    Food<span className="text-gradient">Compass</span>
                </Link>
                <div className={styles.navLinks}>
                    <Link href="/search" className={styles.link}>Explore</Link>

                    {user ? (
                        <>
                            <Link href="/cart" className={styles.cartLink}>
                                Cart ({totalItems})
                            </Link>
                            <div className={styles.userProfile}>
                                <span>Hi, {user.name}</span>
                                <button onClick={logout} className={styles.logoutBtn}>Logout</button>
                            </div>
                        </>
                    ) : (
                        <>
                            <Link href="/login" className={styles.link}>Log in</Link>
                            <Link href="/signup" className="btn btn-primary">Sign up</Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
}
