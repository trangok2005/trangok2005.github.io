import { Download } from 'lucide-react';
import { site } from '../data/site';

type CvButtonProps = {
  variant?: 'primary' | 'outline';
  className?: string;
};

export default function CvButton({ variant = 'primary', className = '' }: CvButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition duration-300 hover:-translate-y-0.5';
  const appearance =
    variant === 'primary'
      ? 'primary-button'
      : 'border border-line bg-surface text-ink hover:border-violet-brand';

  return (
    <a href={site.cvUrl} download={site.cvFileName} className={`${base} ${appearance} ${className}`}>
      <Download size={16} aria-hidden="true" />
      Download CV
    </a>
  );
}
