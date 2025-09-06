
import styles from '../styles/PricingCard.module.css';

interface BillingToggleProps {
  isYearly: boolean;
  onToggle: () => void;
}

const BillingToggle: React.FC<BillingToggleProps> = ({ isYearly, onToggle }) => {
  return (
    <div className={styles.toggleContainer}>
      <span>Monthly Billing</span>
      {/* This is the HTML structure for the custom toggle switch */}
      <label className={styles.switch}>
        <input type="checkbox" checked={isYearly} onChange={onToggle} />
        <span className={styles.sliderRound}></span>
      </label>
      <span>
        Yearly Billing

        <span className={styles.discountLabel}>25% discount</span>
      </span>
    </div>
  );
};

export default BillingToggle;