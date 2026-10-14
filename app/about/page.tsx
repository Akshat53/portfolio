import type { Metadata } from 'next';
import AboutView from './AboutView';
import './about.css';

export const metadata: Metadata = {
  title: 'Akshat Kumar Singh | About',
  description:
    'Akshat Kumar Singh, senior frontend engineer in Noida. Four years of real-time interfaces: WebRTC calling widgets, chat widgets and the half-second between speaking and the screen answering.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'Akshat Kumar Singh | About',
    description:
      'Senior frontend engineer building real-time interfaces: WebRTC calling widgets, chat widgets, sub-second sync.',
    url: '/about',
    type: 'profile',
  },
};

export default function About() {
  return <AboutView />;
}
