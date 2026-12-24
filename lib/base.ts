export const BASE = process.env.NEXT_PUBLIC_BASE ?? '';
export const img = (n: string) => `${BASE}/img/${n}.webp`;
export const href = (p: string) => `${BASE}${p}`;
export const ADDRESS = 'ul. Fabryczna 58, hala B, 31-553 Kraków';
export const PHONE = '+48 12 333 58 58';
export const MAIL = 'bar@radiowa58.pl';
export const LOFTS = 'https://thepeerscollective.com/zaklad58/';

export const LANG_BOOT = `try{var q=new URLSearchParams(location.search).get('lang');if(q==='en'||(q!=='pl'&&localStorage.getItem('lang')==='en')){document.documentElement.classList.add('tr');document.documentElement.lang='en';setTimeout(function(){document.documentElement.classList.remove('tr')},1500)}}catch(e){}`;
