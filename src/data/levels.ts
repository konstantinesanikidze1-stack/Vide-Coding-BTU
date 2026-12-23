import { LevelMeta } from '../types';

export const GRANT_FORMULA =
  'ვითხოვთ 15,000 ₾ → დავხარჯავთ პროდუქტსა (8,000 ₾), მარკეტინგსა (5,000 ₾) და სერვერებზე (2,000 ₾) → 3 თვეში 500 აქტიური სტუდენტი.';

export const LEVELS: LevelMeta[] = [
  {
    id: 1,
    title: 'პრობლემა',
    durationSec: 20,
    thesis: 'მეგობრებთან ფულის გაყოფა და შეხსენება მოუხერხებელია.',
    shortObjective: 'დაიჭირე ქვითრები, აიცილე უხერხული შეხსენებები',
    maxScore: 150,
  },
  {
    id: 2,
    title: 'იდეა',
    durationSec: 15,
    thesis: 'ქვითრის სკანირება და ერთი ბმული წყვეტს პრობლემას.',
    shortObjective: 'დააჭირე და შეაგროვე 3 მანათობელი მინიშნება',
    maxScore: 150,
  },
  {
    id: 3,
    title: 'პროდუქტი',
    durationSec: 25,
    thesis: 'გადაიღე ქვითარი — აპი თავად ითვლის წილს.',
    shortObjective: 'დაასკანერე ქვითარი და გაუგზავნე ბმული 4 მეგობარს',
    maxScore: 200,
  },
  {
    id: 4,
    title: 'ბაზარი',
    durationSec: 15,
    thesis: 'სწრაფი და ქართულ ბანკებზე მორგებული გამოცდილება.',
    shortObjective: 'სწრაფი კლიკებით გაასწარი Excel-სა და კალკულატორს',
    maxScore: 180,
  },
  {
    id: 5,
    title: 'Go-to-market',
    durationSec: 15,
    thesis: 'პირველი 100 სტუდენტი უნივერსიტეტის კლუბებიდან.',
    shortObjective: 'დააჭირე კამპუსის წერტილებს 100 სტუდენტის მოსაზიდად',
    maxScore: 200,
  },
  {
    id: 6,
    title: 'ბიზნესი',
    durationSec: 15,
    thesis: 'უფასო ბაზა, ფასიანი პრემიუმი ჯგუფებისთვის.',
    shortObjective: 'დააბალანსე შემოსავალი ისე, რომ მოგება > ხარჯი იყოს',
    maxScore: 180,
  },
  {
    id: 7,
    title: 'გრანტი',
    durationSec: 20,
    thesis: GRANT_FORMULA,
    shortObjective: 'გაანაწილე 15,000 ₾ გრანტი სწორ პროპორციებში',
    maxScore: 250,
  },
];

export const TOTAL_POSSIBLE_SCORE = LEVELS.reduce((sum, lvl) => sum + lvl.maxScore, 0);
