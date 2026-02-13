import type { FC } from 'react';
import scss from './Header.module.scss';
import { Container } from '@ui/index';
import { Navigation, HeaderTools } from '@module/header/index';
import { Link } from 'react-router-dom';
import { LogoIcon } from '@/assets';
import { paths } from '@/utils';

export const Header: FC = () => {
  return (
    <header className={scss.header}>
      <Container>
        <div className={scss.content}>
          <Link to={paths.home}>
            <LogoIcon />
          </Link>
          <Navigation variant='header' />
          <HeaderTools />
        </div>
      </Container>
    </header>
  );
};