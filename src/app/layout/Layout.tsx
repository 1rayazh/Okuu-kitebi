import { Outlet, ScrollRestoration } from 'react-router-dom';
import { Suspense, type FC } from 'react';
import { Header } from '@module/header/Header';
import { Footer } from '@module/footer/Footer';

export const Layout: FC = () => {
  return (
    <div className={'layout'}>
      <Header />
      <main className={'main'}>
        <Suspense fallback={<div>...Loader</div>}>
          <Outlet />
        </Suspense>
        <ScrollRestoration />
      </main>
      <Footer />
    </div>
  );
};