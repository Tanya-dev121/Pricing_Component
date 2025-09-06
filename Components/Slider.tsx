
import React from 'react';
import styles from '../styles/PricingCard.module.css';

interface SliderProps {
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const Slider: React.FC<SliderProps> = ({ value, onChange }) => {

  const progress = ((value - 1) / 4) * 100;

  return (
    <div className={styles.sliderContainer}>
      <input
        type="range"
        min="1"
        max="5"
        value={value}
        onChange={onChange}
        className={styles.priceSlider}
        style={{ '--progress': `${progress}%` } as React.CSSProperties}
      />
    </div>
  );
};

export default Slider;