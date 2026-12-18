import { useTranslation } from 'react-i18next';

// 路由模块本身也可能下载失败，因此回退界面不依赖 Router 上下文。
export default function Failure({ status }: { status?: number }) {
  const { t } = useTranslation('common');
  const chunkFailed = document.documentElement.dataset.chunkError === 'true';
  return (
    <main
      role='alert'
      className='flex min-h-dvh flex-col items-center justify-center gap-4 px-6 text-center'
    >
      <h1 className='text-xl'>
        {status} {chunkFailed ? t('feedback.chunk') : t('feedback.failed')}
      </h1>
      <button
        className='rounded-lg bg-primary px-4 py-2 text-primary-foreground'
        onClick={() => window.location.reload()}
      >
        {t('feedback.reload')}
      </button>
      <a href={import.meta.env.BASE_URL} className='underline'>
        {t('feedback.home')}
      </a>
    </main>
  );
}
