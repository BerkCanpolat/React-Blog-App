import { getAccessToken, setAccessToken } from "../../auth/token";
import type { RefreshResponse } from "../types/auth.types";

export interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | boolean | undefined>;
}

export class HTTPClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private buildUrl(
    endpoint: string,
    params?: RequestOptions["params"],
  ): string {
    const url = new URL(endpoint, this.baseUrl);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    return url.toString();
  }


    // Eski refreshtoken kodumuz.
    // private async refreshAccessToken(): Promise<string> {
    //     const response = await fetch(`${this.baseUrl}/api/auth/refresh`, {
    //     method: "POST",
    //     credentials: "include",
    //     });

    //     if (!response.ok) {
    //     const errorData = await response.json().catch(() => null);

    //     const error = new Error(errorData?.message || "Oturum Yenilenemedi");

    //     error.name = "RefreshTokenError";

    //     throw error;
    //     }

    //     const data: {
    //     accessToken: string;
    //     } = await response.json();

    //     setAccessToken(data.accessToken);

    //     return data.accessToken;
    // }

    private async refreshAccessToken(): Promise<string> {
    const response = await this.post<RefreshResponse>(
        "/api/auth/refresh"
    );

    const accessToken = response.data.accessToken;

    setAccessToken(accessToken);

    return accessToken;
}

  async request<T>(
    endpoint: string,
    options: RequestOptions = {},
    isRetry = false,
  ): Promise<T> {
    const { params, ...fetchOptions } = options;

    const token = getAccessToken();

    const response = await fetch(this.buildUrl(endpoint, params), {
      ...fetchOptions,
      credentials: "include",

      headers: {
        "Content-Type": "application/json",

        ...(token && {
          Authorization: `Bearer ${token}`,
        }),

        ...fetchOptions.headers,
      },
    });

        // if(
        //     response.status === 401 && !isRetry && endpoint !== "/api/auth/refresh"
        // ) {
        //     await this.refreshAccessToken();

        //     return this.request<T>(endpoint,options,true);
        // };

        if (
        response.status === 401 &&
        token &&
        !isRetry &&
        endpoint !== "/api/auth/login" &&
        endpoint !== "/api/auth/refresh"
        ) {
        await this.refreshAccessToken();

        return this.request<T>(endpoint, options, true);
        }

        if (!response.ok) {
        const errorData = await response.json().catch(() => null);

        const error = new Error(
            errorData?.error?.message || `API request failed: ${response.status}`,
        );

        error.name = "APIError";

        throw error;
        }

        return response.json() as Promise<T>;
  }

  async get<T>(
    endpoint: string,
    params?: RequestOptions["params"],
  ): Promise<T> {
    return this.request(endpoint, {
      method: "GET",
      params,
    });
  }

  async post<TResponse, TBody = unknown>(
    endpoint: string,
    body?: TBody,
  ): Promise<TResponse> {
    return this.request<TResponse>(endpoint, {
      method: "POST",
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async put<TResponse, TBody = unknown>(
    endpoint: string,
    body?: TBody,
  ): Promise<TResponse> {
    return this.request<TResponse>(endpoint, {
      method: "PUT",
      body: body ? JSON.stringify(body) : undefined,
    });
  }

  async patch<TResponse, TBody = unknown>(
    endpoint: string,
    body: TBody,
  ): Promise<TResponse> {
    return this.request<TResponse>(endpoint, {
      method: "PATCH",
      body: JSON.stringify(body),
    });
  }

  async delete<TResponse>(endpoint: string): Promise<TResponse> {
    return this.request<TResponse>(endpoint, {
      method: "DELETE",
    });
  }
}
