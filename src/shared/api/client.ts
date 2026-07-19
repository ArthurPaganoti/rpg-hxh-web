import { getToken } from '../lib/auth';
import type { ResponseDTO, ValidationErrors } from './types';

const API_URL: string = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

export class ApiError extends Error {
  readonly status: number;
  readonly code: string | null;
  readonly validationErrors: ValidationErrors | null;

  constructor(status: number, body: ResponseDTO<unknown> | null) {
    super(body?.message ?? 'Erro inesperado. Tente novamente.');
    this.status = status;
    this.code = body?.code ?? null;
    this.validationErrors =
      body?.code === 'VALIDATION_ERROR' && body.content
        ? (body.content as ValidationErrors)
        : null;
  }
}

export interface ApiResponse<T> {
  body: ResponseDTO<T>;
  headers: Headers;
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
): Promise<ApiResponse<T>> {
  const token = getToken();

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  const body = (await response.json().catch(() => null)) as ResponseDTO<T> | null;

  if (!response.ok || body === null || !body.success) {
    throw new ApiError(response.status, body);
  }

  return { body, headers: response.headers };
}
