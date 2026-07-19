export interface ResponseDTO<T> {
  success: boolean;
  code?: 'VALIDATION_ERROR' | 'BUSINESS_ERROR' | 'INTERNAL_ERROR' | null;
  message: string;
  content?: T | null;
  timestamp: string;
}

export interface LoginDTO {
  email: string;
  senha: string;
}

export interface RegisterDTO {
  name: string;
  email: string;
  senha: string;
  confirmacaoSenha: string;
}

export type ValidationErrors = Record<string, string>;
