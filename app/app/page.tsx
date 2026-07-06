import type { Metadata } from 'next';

import HomePage from '@components/HomePage';
import constants from '@constants';

const {
  company: { tagline: companyTagline, description: companyDescription },
} = constants;

export const metadata: Metadata = {
  title: { absolute: companyTagline },
  description: companyDescription,
  alternates: {
    canonical: '/',
  },
};

export default function Home() {
  return <HomePage />;
}
