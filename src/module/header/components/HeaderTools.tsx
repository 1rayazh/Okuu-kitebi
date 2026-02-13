import scss from '../Header.module.scss';
import { Eye } from 'lucide-react';

export const HeaderTools = () => {
  return (
    <div className={scss.tools}>
      <button className={scss.accessibilityBtn} title="Версия для слабовидящих">
        <Eye size={24} className={scss.eyeIcon} color='#005AB2'/>
      </button>
      
      <div className={scss.langSwitcher}>
        <button className={scss.langBtn}>RU</button>
        <button className={scss.langBtn}>KG</button>
      </div>
    </div>
  );
};