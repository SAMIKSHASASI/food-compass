import Link from 'next/link';

export default function OrderSuccessPage() {
    return (
        <div className="container" style={{
            paddingTop: '150px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '24px'
        }}>
            <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: '#22c55e',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '40px'
            }}>
                ✓
            </div>
            <h1>Order Placed Successfully!</h1>
            <p style={{ color: 'var(--secondary)', maxWidth: '400px' }}>
                Your delicious food is on its way. You will strictly not be redirected to any other website.
            </p>
            <Link href="/" className="btn btn-primary">
                Order More
            </Link>
        </div>
    );
}
