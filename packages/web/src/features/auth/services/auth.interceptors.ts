import axios, {
  type AxiosError,
  type AxiosInstance,
  type InternalAxiosRequestConfig,
} from 'axios';
import { AUTH_ENDPOINTS } from 'src/features/auth/constants';
import { HTTP_STATUS } from 'src/lib/api/constants';
import { createSingleFlight } from 'src/lib/single-flight';

declare module 'axios' {
  interface AxiosRequestConfig {
    skipAuthRefresh?: boolean;
  }
}

interface AuthInterceptorOptions {
  onSessionExpired?: () => void;
}

type RetryConfig = InternalAxiosRequestConfig & { _authRetried?: boolean };

export function installAuthInterceptors(
  http: AxiosInstance,
  options: AuthInterceptorOptions = {},
): () => void {
  const refreshOnce = createSingleFlight<void>();

  const refresh = (): Promise<void> =>
    refreshOnce(() =>
      axios
        .post(AUTH_ENDPOINTS.refresh, null, {
          baseURL: http.defaults.baseURL,
          withCredentials: true,
        })
        .then(() => undefined),
    );

  const interceptorId = http.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const config = error.config as RetryConfig | undefined;

      if (
        !config ||
        error.response?.status !== HTTP_STATUS.Unauthorized ||
        config.skipAuthRefresh
      ) {
        throw error;
      }

      if (config._authRetried) {
        options.onSessionExpired?.();
        throw error;
      }

      config._authRetried = true;

      try {
        await refresh();
        return http(config);
      } catch {
        options.onSessionExpired?.();
        throw error;
      }
    },
  );

  return () => {
    http.interceptors.response.eject(interceptorId);
  };
}
