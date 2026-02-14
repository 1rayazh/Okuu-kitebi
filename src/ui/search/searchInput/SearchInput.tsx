import type { FC } from 'react';
import type { SearchInputProps } from '../types/types';
import styles from './SearchInput.module.scss';
import { SearchIcon } from '../../../assets/SearchInput/searchIcon';
import { CloseIcon } from '../../../assets/SearchInput/CloseIcon';

export const SearchInput: FC<SearchInputProps> = ({
  value,
  onChange,
  placeholder,
  variant,
}) => {
  return (
    <div className={styles.wrapper}>
      <span className={styles.searchIcon}>
        <SearchIcon className={styles.icon} />
      </span>

      <input
        className={`${styles.search} ${styles[variant]}`}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />

      {value && (
        <button
          type="button"
          className={styles.closeBtn}
          onClick={() => onChange('')}
        >
          <CloseIcon className={styles.clearIcon} />
        </button>
      )}
    </div>
  );
};
