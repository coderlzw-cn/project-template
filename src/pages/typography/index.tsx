import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Typography() {
  const { t } = useTranslation('common');
  const [size, setSize] = useState(36);
  return (
    <main className='mx-auto max-w-xl px-6 py-16'>
      <h1 className='mb-8 font-display text-4xl'>{t('showcase.typography')}</h1>
      <label className='flex items-center gap-4 text-sm'>
        {t('showcase.size')}
        <input
          className='min-w-0 flex-1 accent-primary'
          type='range'
          min={16}
          max={64}
          value={size}
          onChange={e => setSize(e.target.valueAsNumber)}
        />
        <output className='tabular-nums'>{size}px</output>
      </label>
      {(['font-display', 'font-sans'] as const).map(font => (
        <section key={font} className='mt-8 border-t border-border pt-6'>
          <h2 className='mb-3 text-sm text-muted-foreground'>
            {font === 'font-display' ? 'Instrument Serif' : 'DM Sans'}
          </h2>
          <p
            className={font + ' leading-tight wrap-anywhere'}
            style={{ fontSize: size }}
          >
            Aa 0123
            <br />
            {t('showcase.sample')}
          </p>
        </section>
      ))}
    </main>
  );
}
