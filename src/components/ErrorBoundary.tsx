import { Component, type ErrorInfo, type PropsWithChildren } from 'react';

import Failure from './Failure';

interface State {
  error: Error | null;
}

/** 全局错误边界：捕获渲染阶段的未处理异常，避免白屏 */
export default class ErrorBoundary extends Component<PropsWithChildren, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // 可在此接入监控平台（如 Sentry）上报
    console.error(error, info);
  }

  render() {
    if (this.state.error) {
      return <Failure />;
    }
    return this.props.children;
  }
}
