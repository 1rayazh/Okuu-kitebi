export type InputVariant = 'primary' | 'secondary';
export type DropdownVariant = 'attached' | 'floating';

export interface SearchOption {
  label: string;
  value: string;
}

export interface SearchProps {
  options: SearchOption[];
  placeholder?: string;
  inputVariant?: InputVariant;
  dropdownVariant?: DropdownVariant;
}

export interface SearchInputProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  variant: InputVariant;
}

export interface SearchDropdownProps {
  options: SearchOption[];
  onSelect: (v: string) => void;
  variant: DropdownVariant;
}
