import { isRouteErrorResponse, useRouteError } from 'react-router';
import Failure from './Failure';

// 只展示状态码和本地化文案，避免直接渲染后端错误详情。
export default function RouteError() {
  const error = useRouteError();
  return (
    <Failure status={isRouteErrorResponse(error) ? error.status : undefined} />
  );
}
