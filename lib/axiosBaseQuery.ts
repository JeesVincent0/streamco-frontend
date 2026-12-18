import type { BaseQueryFn } from "@reduxjs/toolkit/query";
import { axiosIntance } from "./axios";
import { logout } from "./slice/authSlice";

export const axiosBaseQuery =
  (): BaseQueryFn<
    {
      url: string;
      method: string;
      data?: unknown;
      params?: unknown;
    },
    unknown,
    unknown
  > =>
  async ({ url, method, data, params }, api) => {
    // Extract signal from the api object
    const { signal } = api;

    try {
      const result = await axiosIntance({
        url,
        method,
        data,
        params,
        signal, // ─── Pass signal here ───
      });

      return { data: result.data };
    } catch (error: unknown) {
      const axiosError = error as {
        response: { status: number; data: unknown };
      };
      const status = axiosError.response?.status;

      if (status === 401) {
        try {
          await axiosIntance.post("/auth/refresh-token");
        } catch {
          api.dispatch(logout());
          return {
            error: { status: 401, data: "Session expired" },
          };
        }

        try {
          const retryResult = await axiosIntance({
            url,
            method,
            data,
            params,
            signal, // ─── Pass signal here too ───
          });

          return { data: retryResult.data };
        } catch (retryError: unknown) {
          const { response } = retryError as {
            response?: { status: number; data: unknown };
          };

          if (response?.status === 401) {
            api.dispatch(logout());
            return {
              error: { status: 401, data: "Session expired" },
            };
          }

          // The session is fine: report what really went wrong.
          return {
            error: { status: response?.status, data: response?.data },
          };
        }
      }

      return {
        error: {
          status,
          data: axiosError.response?.data,
        },
      };
    }
  };
