
import Head from 'next/head';

import styles from '../styles/PricingCard.module.css';
import PricingCard from '@/Components/PricingCard';

interface HomeProps {
  toggleDarkMode: () => void;
  isDarkMode: boolean;
}

export default function Home({ toggleDarkMode, isDarkMode }: HomeProps) {
  return (
    <>
      <Head>
        <title>Interactive Pricing Component</title>
      </Head>
      <main className={styles.pageContainer}>
        <div className={styles.header}>
          <h1 className={styles.title}>Simple, traffic-based pricing</h1>
          <p className={styles.subtitle}>Sign-up for our 30-day trial. No credit card required.</p>
          {/* Add the onClick handler here */}
          <button className={styles.darkModeToggle} onClick={toggleDarkMode}>
            {isDarkMode ? '🌞' : '🌙'}
          </button>
        </div>
        
        <PricingCard/>
      </main>
    </>
  );
}