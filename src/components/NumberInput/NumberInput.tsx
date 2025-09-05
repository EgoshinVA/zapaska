import styles from './NumberInput.module.scss';
import {ChangeEvent} from "react";

type Props = {
    value: number
    onChange: (value: number) => void
    min: number
    max: number
};

export const NumberInput = ({ value, onChange, min = 1, max }: Props) => {
    const handleIncrement = () => {
        const newValue = value + 1;
        if (max === undefined || newValue <= max) {
            onChange(newValue);
        }
    };

    const handleDecrement = () => {
        const newValue = value - 1;
        if (newValue >= min) {
            onChange(newValue);
        }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        let newValue = parseInt(e.target.value, 10);
        if (isNaN(newValue)) newValue = min;

        if (newValue < min) newValue = min;
        if (max !== undefined && newValue > max) newValue = max;

        onChange(newValue);
    };

    return (
        <div className={styles.numberInput}>
            <input
                type="number"
                value={value}
                onChange={handleChange}
                className={styles.input}
                min={min}
                max={max}
            />
            <button
                type="button"
                className={`${styles.button} ${styles.decrement}`}
                onClick={handleDecrement}
                disabled={value <= min}
            >
                −
            </button>
            <button
                type="button"
                className={`${styles.button} ${styles.increment}`}
                onClick={handleIncrement}
                disabled={max !== undefined && value >= max}
            >
                +
            </button>
        </div>
    );
};