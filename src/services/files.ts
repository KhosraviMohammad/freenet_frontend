import { apiClient } from './api';
import { FileUploadResponse, PresignedUrlResponse, PublicUrlResponse, FileDeleteResponse, FileUploadOptions, FileErrorResponse, MyFile, MyFilesResponse } from '@/interfaces';

const prefix = '/api/media';

class FileService {
  async uploadFile(file: File, options?: FileUploadOptions): Promise<FileUploadResponse> {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${apiClient.baseURL}${prefix}/files/upload`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.getAuthToken()}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw errorData;
      }

      const result = await response.json();
      options?.onSuccess?.(result);
      return result;
    } catch (error) {
      const errorResponse: FileErrorResponse = {
        success: false,
        error: {
          key: 'upload_error',
          message: error instanceof Error ? error.message : 'Unknown error',
          code: 'UPLOAD_FAILED'
        },
        timestamp: new Date().toISOString()
      };
      options?.onError?.(errorResponse);
      throw error;
    }
  }

  async getPresignedUrl(fileName: string, expiry?: number): Promise<PresignedUrlResponse> {
    const queryParams = new URLSearchParams();
    queryParams.append('fileName', fileName);
    if (expiry) {
      queryParams.append('expiry', expiry.toString());
    }
    
    const endpoint = `${prefix}/files/presigned?${queryParams.toString()}`;
    return apiClient.get<PresignedUrlResponse>(endpoint);
  }

  async getPublicUrl(fileName: string): Promise<PublicUrlResponse> {
    const queryParams = new URLSearchParams();
    queryParams.append('fileName', fileName);
    
    const endpoint = `${prefix}/files/public?${queryParams.toString()}`;
    return apiClient.get<PublicUrlResponse>(endpoint);
  }

  async deleteFile(fileName: string): Promise<FileDeleteResponse> {
    const queryParams = new URLSearchParams();
    queryParams.append('fileName', fileName);
    
    const endpoint = `${prefix}/files/delete?${queryParams.toString()}`;
    return apiClient.delete<FileDeleteResponse>(endpoint);
  }

  async getMyFiles(): Promise<MyFile[]> {
    const endpoint = `${prefix}/files/my-files`;
    const response = await apiClient.get<MyFilesResponse>(endpoint);
    return response.files || [];
  }

  getAuthToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('access_token') || sessionStorage.getItem('access_token');
  }

  // Utility methods
  validateFileType(file: File): boolean {
    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'application/pdf',
      'video/mp4',
      'video/webm',
      'video/x-matroska'
    ];
    return allowedTypes.includes(file.type);
  }

  validateFileSize(file: File, maxSizeInMB: number = 10): boolean {
    const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
    return file.size <= maxSizeInBytes;
  }

  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }
}

// Export singleton instance
export const fileService = new FileService();

// Export individual methods for convenience
export const { uploadFile, getPresignedUrl, getPublicUrl, deleteFile, getMyFiles, validateFileType, validateFileSize, formatFileSize } = fileService;
