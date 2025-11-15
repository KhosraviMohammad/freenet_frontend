export interface FileUploadResponse {
  fileName: string;
  presignedUrl: string;
  publicUrl: string;
  contentType: string;
  size: number;
}

export interface PresignedUrlResponse {
  presignedUrl: string;
}

export interface PublicUrlResponse {
  publicUrl: string;
}

export interface FileDeleteResponse {
  fileName: string;
  message: string;
  deletedAt: string;
  details: {
    bucket: string;
    size: number;
  };
}

export interface FileError {
  key: string;
  message: string;
  code: string;
  extra?: Record<string, unknown>;
}

export interface FileErrorResponse {
  success: false;
  error: FileError;
  timestamp: string;
}

export interface FileUploadOptions {
  onProgress?: (progress: number) => void;
  onSuccess?: (response: FileUploadResponse) => void;
  onError?: (error: FileErrorResponse) => void;
}

export interface MyFile {
  id: string;
  fileName: string;
  originalName: string;
  mimeType: string;
  size: number;
  bucket: string;
  createdAt: string;
  userId: string;
  presignedUrl: string;
  publicUrl: string;
}

export interface MyFilesResponse {
  totalFiles: number;
  files: MyFile[];
}