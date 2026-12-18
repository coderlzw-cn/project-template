import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { ROUTES } from '@/constants/routes';

export default function NotFound() {
  const { t } = useTranslation('common');
  return (
    <main className='flex min-h-[70dvh] flex-col items-center justify-center gap-4'>
      <h1 className='text-2xl'>404 · {t('feedback.notFound')}</h1>
      <Link className='underline' to={ROUTES.HOME}>
        {t('feedback.home')}
      </Link>
    </main>
  );
}
