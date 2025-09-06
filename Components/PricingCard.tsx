
import { useState } from 'react';
import Slider from './Slider';
import BillingToggle from './BillingToggle';
import styles from '../styles/PricingCard.module.css';

const pricingData = [
  { views: '10K', price: 8 },
  { views: '50K', price: 12 },
  { views: '100K', price: 16 },
  { views: '500K', price: 24 },
  { views: '1M', price: 36 },
];

const PricingCard = () => {
  const [sliderValue, setSliderValue] = useState(3);
  const [isYearly, setIsYearly] = useState(false);
  
  const { views, price } = pricingData[sliderValue - 1];
  const finalPrice = isYearly ? price * 0.75 : price;
  
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderValue(Number(e.target.value));
  };

  const handleToggle = () => {
    setIsYearly(!isYearly);
  };
  
  return (
    <div className={styles.container}>
      <div className={styles.pricingHeader}>
        <span className={styles.pageviews}>{views} PAGEVIEWS</span>
        <div className={styles.priceDisplay}>
          ${finalPrice.toFixed(2)}<span>/ {isYearly ? 'year' : 'month'}</span>
        </div>
      </div>
      
      {/* The main price slider component */}
      <Slider value={sliderValue} onChange={handleSliderChange} />

      {/* The toggle switch for monthly/yearly billing */}
      <div className={styles.toggleSection}>
        <BillingToggle isYearly={isYearly} onToggle={handleToggle} />
      </div>

      <div className={styles.footer}>
        <ul className={styles.featureList}>
          <li><img src="/images/icon-check.svg" alt="Check" /> Unlimited websites</li>
          <li><img src="/images/icon-check.svg" alt="Check" /> 100% data ownership</li>
          <li><img src="/images/icon-check.svg" alt="Check" /> Email reports</li>
        </ul>
        <button className={styles.ctaButton}>Start my trial</button>
      </div>
    </div>
  );
};

export default PricingCard;