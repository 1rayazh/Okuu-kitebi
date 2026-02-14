import { useState } from 'react';
import type { FC } from 'react';
import { SearchInput } from './searchInput/SearchInput';
import { SearchDropdown } from './searchDropdown/SearchDropdown';
import type { SearchProps } from './types/types';
import styles from './Search.module.scss';

export const Search: FC<SearchProps> = ({
  options,
  placeholder = 'Search...',
  inputVariant = 'primary',
  dropdownVariant = 'attached',
}) => {
  const [value, setValue] = useState('');
  const [open, setOpen] = useState(false);

  const filtered = options.filter((o) =>
    o.label.toLowerCase().includes(value.toLowerCase())
  );

  return (
    <div className={styles.wrapper}>
      <SearchInput
        value={value}
        placeholder={placeholder}
        variant={inputVariant}
        onChange={(v) => {
          setValue(v);
          setOpen(v.length > 0);
        }}
      />

      {open && filtered.length > 0 && (
        <SearchDropdown
          options={filtered}
          variant={dropdownVariant}
          onSelect={(v) => {
            setValue(v);
            setOpen(false);
          }}
        />
      )}
    </div>
  );
};
