import { Suspense } from 'react';
import InvestApp from './InvestApp';

export default function Page() {
  return (
    <Suspense fallback={null}>
      <InvestApp />
    </Suspense>
  );
}
