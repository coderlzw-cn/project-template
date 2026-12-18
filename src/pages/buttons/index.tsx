import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Buttons() {
  const { t } = useTranslation('common');
  const [count, setCount] = useState(0);
  return (
    <main className='mx-auto max-w-xl px-6 py-16'>
      <h1 className='mb-8 font-display text-4xl'>{t('showcase.buttons')}</h1>
      <section className='rounded-2xl border border-border bg-card p-10 text-center'>
        <p className='text-sm text-muted-foreground'>{t('showcase.clicks')}</p>
        <output className='my-6 block text-6xl tabular-nums'>{count}</output>
        <div className='flex justify-center gap-3'>
          <button
            className='rounded-lg bg-primary px-6 py-2 text-primary-foreground hover:opacity-90'
            onClick={() => setCount(value => value + 1)}
          >
            +1
          </button>
          <button
            className='rounded-lg border border-border px-4 py-2 enabled:hover:bg-accent disabled:opacity-50'
            disabled={!count}
            onClick={() => setCount(0)}
          >
            {t('showcase.reset')}
          </button>
        </div>
      </section>
    </main>
  );
}
