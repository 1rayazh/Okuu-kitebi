import type { FC } from 'react';
import scss from '../Footer.module.scss';
import { MapPin, Mail, Phone } from 'lucide-react';
import { CONTACTS } from '@utils/index';
import { Typography } from '@ui/index';

export const Contacts: FC = () => {
  return (
    <address className={scss.contacts}>
      <Typography variant="mainText" weight="700" color="white" className={scss.columnTitle}>
        Байланыштар
      </Typography>
      
      <div className={scss.contactItem}>
        <MapPin size={20} color="white" strokeWidth={1.5} className={scss.icon} />
        <Typography variant="smallText" weight="400" color="white">
          {CONTACTS.address}
        </Typography>
      </div>

      <div className={scss.contactItem}>
        <Mail size={20} color="white" strokeWidth={1.5} className={scss.icon} />
        <a href={`mailto:${CONTACTS.email}`}>
          <Typography variant="smallText" weight="400" color="white">
            {CONTACTS.email}
          </Typography>
        </a>
      </div>

      <div className={scss.contactItem}>
        <Phone size={20} color="white" strokeWidth={1.5} className={scss.icon} />
        <div className={scss.phones}>
          {CONTACTS.phones.map((phone) => (
            <a key={phone} href={`tel:${phone.replace(/\D/g, '')}`}>
              <Typography variant="smallText" weight="400" color="white">
                {phone}
              </Typography>
            </a>
          ))}
        </div>
      </div>
    </address>
  );
};