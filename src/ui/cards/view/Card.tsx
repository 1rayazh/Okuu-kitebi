import type { FC } from 'react';
import { Typography } from '@ui/index';
import scss from './Card.module.scss';
import type { CardProps } from '../types/types';

export const Card: FC<CardProps> = ({ variant, image, title, description, badge, year }) => {
  return (
    <div className={scss.card}>
      {badge && <div className={scss.badge}>{badge}</div>}
      
      <div className={scss.imageWrapper}>
        <img src={image} alt={title} className={scss[variant]} />
      </div>

      <div className={scss.info}>
        <Typography variant="h3">{title}</Typography>
        {description && <Typography variant="smallText">{description}</Typography>}
        {year && <Typography variant="smallText">{year}</Typography>}
        
        {variant === 'news' && (
           <span className={scss.link}>Подробнее</span> 
        )}
      </div>
    </div>
  );
};