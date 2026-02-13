import { useState, type FC } from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronDown } from 'lucide-react'; 
import { Typography } from '@ui/index';
import classNames from 'classnames';
import scss from '../Header.module.scss';

interface NavItemProps {
  item: { title: string; path: string; children?: { title: string; path: string }[] };
}

export const NavItem: FC<NavItemProps> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li 
      className={scss.navItemContainer}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <div className={scss.linkWrapper}>
        <NavLink to={item.path} className={({ isActive }) => classNames(scss.link, isActive && scss.active)}>
          <Typography variant="bodySmallText" weight="500" color="black">
            {item.title}
          </Typography>
        </NavLink>
        {item.children && <ChevronDown size={16} className={classNames(scss.arrow, isOpen && scss.rotate)} />}
      </div>

      {item.children && isOpen && (
        <ul className={scss.dropdown}>
          {item.children.map((child) => (
            <li key={child.path} className={scss.dropdownItem}>
              <NavLink to={child.path}>
                <Typography variant="smallText" weight="400" color="black">
                  {child.title}
                </Typography>
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
};