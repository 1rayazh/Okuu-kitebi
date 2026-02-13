import { IconFacebook, IconInstagram, IconWhatsapp } from "@/assets";

export const paths = {
    home: '/',
    about: '/about',
    expertise: '/expertise'
}

export const NAV_ITEMS = [
  { title: 'О нас',
    path: '/about',
    children: [
      { title: 'О нас', path: '/about' },
      { title: 'Карта / Отчеты', path: '/reports' },
      { title: 'Контакты', path: '/contacts' },
    ] 
  },
  { title: 'Экспертиза', path: '/expertise' },
  { title: 'Издательство', path: '/publishHome'},
  { title: 'Аренда', path: '/rent' },
  { title: 'Новости', path: '/news'},
  { title: 'НПА', path: '/NPA'}
];

export const SOCIALS = [
  { title: 'Instagram', path: 'https://instagram.com/...', icon: IconInstagram},
  { title: 'WhatsApp', path: 'https://wa.me/...', icon: IconWhatsapp},
  { title: 'FaceBook', path: 'https://facebook.com/...', icon: IconFacebook }
];

export const Specialists = [
    {title: 'Библиотекарям', path: '/'},
    {title: 'Вакансии', path: '/'}
]

export const CONTACTS = {
  address: 'Бишкек ш., Логвиненко көч., 55',
  email: 'okuu.kitebi@gmail.com',
  phones: ['+996 (312) 66-03-31', '+996 (312) 66-03-12'],
};
