import { useCallback, useSyncExternalStore } from 'react';

const MOBILE_QUERY = '(max-width: 767px)';
const getServerSnapshot = () => false;

/** 订阅媒体查询；服务端使用稳定默认值，客户端 hydration 后读取实际偏好。 */
export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (notify: () => void) => {
      const media = window.matchMedia(query);
      media.addEventListener('change', notify);
      return () => media.removeEventListener('change', notify);
    },
    [query],
  );
  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** 与 CSS 媒体查询使用相同判断依据，避免 viewport 边界判断不一致。 */
export function useIsMobile() {
  return useMediaQuery(MOBILE_QUERY);
}
