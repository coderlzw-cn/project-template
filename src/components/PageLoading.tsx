import { useTranslation } from 'react-i18next';

export default function PageLoading() {
  const { t } = useTranslation('common');
  return (
    <div
      role='status'
      className='fixed inset-0 z-50 flex animate-page-loading items-center justify-center gap-3 bg-background/85 text-sm text-foreground backdrop-blur-sm'
    >
      <span
        aria-hidden='true'
        className='size-5 rounded-full border-2 border-primary border-t-transparent motion-safe:animate-spin'
      />
      {t('loading.plain')}
    </div>
  );
}
