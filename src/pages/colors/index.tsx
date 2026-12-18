import { useTranslation } from 'react-i18next';
import { useTheme } from '@/hooks/useTheme';

export default function Colors() {
  const { t } = useTranslation('common');
  const { toggleTheme, isDark } = useTheme();
  return (
    <main className='mx-auto max-w-xl px-6 py-16'>
      <header className='mb-8 flex items-center justify-between'>
        <h1 className='font-display text-4xl'>{t('showcase.colors')}</h1>
        <button
          onClick={toggleTheme}
          className='rounded-lg border border-border px-4 py-2 text-sm hover:bg-accent'
        >
          {isDark ? t('theme.light') : t('theme.dark')}
        </button>
      </header>
      <ul className='grid grid-cols-2 gap-4'>
        {(['primary', 'background', 'foreground', 'border'] as const).map(
          token => (
            <li key={token}>
              <div
                className='mb-3 aspect-video rounded-xl border border-border'
                style={{ backgroundColor: `var(--${token})` }}
              />
              {t(`showcase.${token}`)}
              <code className='block text-xs text-muted-foreground'>
                --{token}
              </code>
            </li>
          ),
        )}
      </ul>
    </main>
  );
}
