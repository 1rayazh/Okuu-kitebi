import type { FC } from 'react';
import scss from '../Footer.module.scss'
import { Specialists } from '@utils/index';
import { Typography } from '@ui/index';

export const Specialist: FC = () => {
    return (
        <div className={scss.specialistColumn}> 
            <Typography variant="mainText" weight="700" color="white" className={scss.columnTitle}>
                Для специалистов
            </Typography>
            <div className={scss.specialistList}>
                {Specialists.map((item) => (
                    <a 
                        key={item.title}
                        href={item.path}
                        target='_blank'
                        rel='noreferrer'
                        className={scss.specialistLink}
                    >
                        <Typography variant="smallText" weight="400" color="white70">
                            {item.title}
                        </Typography>
                    </a>
                ))}
            </div>
        </div>
    )
};