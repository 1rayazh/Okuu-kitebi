import type { FC } from 'react';
import { NavLink as RouterLink } from 'react-router-dom';
import { NAV_ITEMS } from '@utils/index';
import { Typography } from '@ui/index';
import classNames from 'classnames';
import scss from '../Header.module.scss';
import { NavItem } from './NavItem';

interface NavigationProps {
  variant?: 'header' | 'footer';
}

export const Navigation: FC<NavigationProps> = ({ variant = 'header' }) => {
  const isHeader = variant === 'header';

  return (
    <nav className={classNames(scss.nav, scss[variant])}>
      {!isHeader && (
        <Typography variant="mainText" weight="700" color="white" className={scss.columnTitle}>
          Меню
        </Typography>
      )}

      <ul className={scss.navList}>
        {NAV_ITEMS.map((item) => (
          isHeader ? (
            <NavItem key={item.path} item={item} />
          ) : (
            <li key={item.path}>
              <RouterLink to={item.path}>
                <Typography variant="smallText" weight="400" color="white70">
                  {item.title}
                </Typography>
              </RouterLink>
            </li>
          )
        ))}
      </ul>
    </nav>
  );
};