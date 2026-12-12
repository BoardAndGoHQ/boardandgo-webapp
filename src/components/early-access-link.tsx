'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, type ReactNode } from 'react';
import { earlyAccess } from '@/content/site';
import { earlyAccessHref } from '@/lib/early-access';

type EarlyAccessLinkProps = {
  className?: string;
  children: ReactNode;
};

function EarlyAccessLinkInner({ className, children }: EarlyAccessLinkProps) {
  const searchParams = useSearchParams();
  const href = earlyAccessHref(`?${searchParams.toString()}`);
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function EarlyAccessLink({ className, children }: EarlyAccessLinkProps) {
  return (
    <Suspense
      fallback={
        <Link href={earlyAccess.path} className={className}>
          {children}
        </Link>
      }
    >
      <EarlyAccessLinkInner className={className}>{children}</EarlyAccessLinkInner>
    </Suspense>
  );
}
