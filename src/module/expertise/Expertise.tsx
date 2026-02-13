import type { FC } from 'react';
import scss from './Expertise.module.scss';

export const Expertise: FC = () => {
    return (
        <section className={scss.Expertise}>
            <div className='container'>
                <div className={scss.content}>Expertise</div>
            </div>
        </section>
    );
};
