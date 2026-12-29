import { useLocales } from 'expo-localization';
import { en, enCategories } from './en';
import { th, thCategories } from './th';

const priceFormat = {
  en: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }),
  th: new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'USD' }),
};

export function useLocalization() {
  const locales = useLocales();
  const thai = locales[0]?.languageCode === 'th';
  const categories = thai ? thCategories : enCategories;
  const currency = thai ? priceFormat.th : priceFormat.en;

  return {
    locale: thai ? 'th-TH' : 'en-US',
    copy: thai ? th : en,
    formatPrice: (price: number) => currency.format(price),
    formatCategory: (category: string) => categories.get(category) ?? category,
  };
}
