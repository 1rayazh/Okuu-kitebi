import type { FC } from 'react';
import scss from './Footer.module.scss';
import { Container } from '@ui/index';
import { Specialist, Info, Contacts } from '@module/footer/index';
import { Navigation } from '../header/components/Navigation';

export const Footer: FC = () => {
  return (
    <footer className={scss.footer}> 
      <Container>
        <div className={scss.content}>
          <Info />
          <Navigation variant="footer" />
          <Specialist />
          <Contacts />
        </div>
      </Container>
    </footer>
  );
};