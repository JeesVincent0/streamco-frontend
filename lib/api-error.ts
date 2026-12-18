interface ApiErrorBody {
  message?: string | string[];
  error?: string | { code?: string; message?: string };
}

export interface ApiError {
  status?: number;
  code?: string;
  message: string;
}

/** Reads every error shape the API returns (see `axiosBaseQuery`). */
export const getApiError = (
  error: unknown,
  fallback = "Something went wrong, please try again",
): ApiError => {
  const { status, data } = (error ?? {}) as {
    status?: number;
    data?: ApiErrorBody | string;
  };

  if (status === 401) {
    return {
      status,
      message: "Your session has expired, please sign in again",
    };
  }

  // Server faults carry no message that is useful to the user.
  if (!status || status >= 500 || !data || typeof data === "string") {
    return { status, message: fallback };
  }

  const blocked = typeof data.error === "object" ? data.error : undefined;
  const message = blocked?.message ?? data.message;

  return {
    status,
    code: blocked?.code,
    message: (Array.isArray(message) ? message[0] : message) || fallback,
  };
};
