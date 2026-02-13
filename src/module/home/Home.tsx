'use client'
import type { FC } from 'react';
import scss from './Home.module.scss';
import { Container } from '@/ui';

export const Home: FC = () => {
  return (
    <section className={scss.Home}>
      <Container>
        <div className={scss.content}>Home</div>
      </Container>
    </section>
  );
};
