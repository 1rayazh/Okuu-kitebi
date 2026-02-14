import type { FC } from 'react';
import type { SearchDropdownProps } from '../types/types';
import styles from './SearchDropdown.module.scss';

export const SearchDropdown: FC<SearchDropdownProps> = ({
  options,
  onSelect,
  variant,
}) => {
  return (
    <div className={`${styles.dropdown} ${styles[variant]}`}>
      <div className={styles.listWrapper}>
        <ul className={styles.list}>
          {options.map((o) => (
            <li
              key={o.value}
              className={styles.option}
              onClick={() => onSelect(o.value)}
            >
              {o.label}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
