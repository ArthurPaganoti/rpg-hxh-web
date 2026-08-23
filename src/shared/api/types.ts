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

export interface RoomResponseDTO {
  id: string;
  name: string;
  description?: string | null;
  masterName: string;
  currentPlayers: number;
  maxPlayers: number;
  createdAt: string;
  hasCover: boolean;
  isMaster: boolean;
}

export interface CreateRoomDTO {
  name: string;
  description?: string;
  maxPlayers?: number;
}

export interface UpdateRoomDTO {
  name: string;
  description?: string;
  maxPlayers?: number;
}

export interface RoomMemberResponseDTO {
  id: number;
  name: string;
  joinedAt: string;
  isMaster: boolean;
}

export interface RoomBanResponseDTO {
  id: number;
  name: string;
  bannedAt: string;
}

export interface SheetResponseDTO {
  userId: number;
  ownerName: string;
  fileName: string;
  contentType: string;
  sizeBytes: number;
  uploadedAt: string;
  isMine: boolean;
}

export interface InviteResponseDTO {
  inviteUrl: string;
}

export type ValidationErrors = Record<string, string>;
