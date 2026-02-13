import type { FC } from 'react';
import scss from './About.module.scss';
import { Container } from '@/ui';

export const About: FC = () => {
    return (
        <section className={scss.About}>
            <Container>
                <div className={scss.content}>About</div>
            </Container>    
        </section>
    );
};
