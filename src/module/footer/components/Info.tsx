import type { FC } from 'react';
import scss from '../Footer.module.scss';
import { paths, SOCIALS } from '@utils/index'; 
import { Typography } from '@ui/index';
import { LogoIconFooter } from '@/assets/index';
import { Link } from 'react-router-dom';

export const Info: FC = () => {
  return (
    <div className={scss.info}>
      <Link to={paths.home}>
        <LogoIconFooter />
      </Link>    
      
      <div className={scss.socials}>
        {SOCIALS.map((social) => {
          const Icon = social.icon; 
          
          return (
            <a 
              key={social.title} 
              href={social.path} 
              target="_blank" 
              rel="noreferrer"
              className={scss.socialLink}
            >
              <Icon />
            </a>
          );
        })}
      </div>

      <Typography variant="smallText2" weight="400" color="white70" className={scss.copyright}>
        © Copyright ОКУУ КИТЕБИ.<br />
        Бардык укуктар корголгон
      </Typography>
    </div>
  );
};