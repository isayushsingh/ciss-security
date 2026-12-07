'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import type { Lang } from '@/i18n/dictionaries';
import { LANG_PATH, storeLang } from '@/i18n/config';

type Props = {
  to: Lang;
  className?: string;
  current?: boolean;
  label?: string;
  onNavigate?: () => void;
  children: ReactNode;
};

/** Link to the other language version that also remembers the visitor's choice. */
export default function LangLink({ to, className, current, label, onNavigate, children }: Props) {
  return (
    <Link
      href={LANG_PATH[to]}
      hrefLang={to}
      lang={to}
      className={className}
      aria-label={label}
      aria-current={current ? 'page' : undefined}
      scroll={false}
      onClick={() => {
        storeLang(to);
        onNavigate?.();
      }}
    >
      {children}
    </Link>
  );
}
