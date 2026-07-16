'use client';

import { useState, useCallback } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiClient } from '@/lib/api-client';

interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

interface UseFileUploadOptions {
  onSuccess?: (data: any) => void;
  onError?: (error: Error) => void;
  onProgress?: (progress: UploadProgress) => void;
}

export function useFileUpload(options: UseFileUploadOptions = {}) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const uploadMutation = useMutation({
    mutationFn: async ({ file, endpoint }: { file: File; endpoint?: string }): Promise<any> => {
      const formData = new FormData();
      formData.append('file', file);
      const uploadEndpoint = endpoint || '/upload';

      return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();

        // Progress tracking
        if (options.onProgress) {
          xhr.upload.addEventListener('progress', (e) => {
            if (e.lengthComputable) {
              const progress: UploadProgress = {
                loaded: e.loaded,
                total: e.total,
                percentage: Math.round((e.loaded / e.total) * 100),
              };
              options.onProgress!(progress);
            }
          });
        }

        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            const response = JSON.parse(xhr.responseText);
            resolve(response);
          } else {
            const error = new Error(xhr.statusText || 'Upload failed');
            reject(error);
          }
        };

        xhr.onerror = () => {
          reject(new Error('Network error during upload'));
        };

        // Get base URL from environment or use relative path
        const baseURL = process.env.NEXT_PUBLIC_API_URL || '';
        xhr.open('POST', `${baseURL}${uploadEndpoint}`);
        
        // Add auth token if available
        const token = document.cookie
          .split('; ')
          .find(row => row.startsWith('auth_token='))
          ?.split('=')[1];
        
        if (token) {
          xhr.setRequestHeader('Authorization', `Bearer ${token}`);
        }

        xhr.send(formData);
      });
    },
    onSuccess: (data) => {
      setIsUploading(false);
      setError(null);
      options.onSuccess?.(data);
      // Invalider les queries concernées
      queryClient.invalidateQueries();
    },
    onError: (err: Error) => {
      setIsUploading(false);
      setError(err.message);
      options.onError?.(err);
    },
  });

  const uploadFile = useCallback(async (file: File, endpoint?: string) => {
    // Validation
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      const error = new Error('File size exceeds 10MB limit');
      setError(error.message);
      options.onError?.(error);
      return;
    }

    setIsUploading(true);
    setError(null);
    await uploadMutation.mutateAsync({ file, endpoint });
  }, [uploadMutation, options]);

  const reset = useCallback(() => {
    setError(null);
    setIsUploading(false);
  }, []);

  return {
    uploadFile,
    isUploading,
    error,
    reset,
    progress: uploadMutation.variables ? undefined : undefined, // Will be set via onProgress callback
  };
}

// Validation helpers
export function validateFileType(file: File, allowedTypes: string[]): boolean {
  return allowedTypes.some(type => {
    if (type.endsWith('/*')) {
      const category = type.split('/')[0];
      return file.type.startsWith(category);
    }
    return file.type === type;
  });
}

export function validateFileSize(file: File, maxSizeMB: number): boolean {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  return file.size <= maxSizeBytes;
}

export const FILE_CONSTRAINTS = {
  IMAGE: {
    types: ['image/jpeg', 'image/png', 'image/webp', 'image/gif'],
    maxSizeMB: 5,
    accept: 'image/jpeg,image/png,image/webp,image/gif',
  },
  PDF: {
    types: ['application/pdf'],
    maxSizeMB: 10,
    accept: '.pdf',
  },
  CV: {
    types: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
    maxSizeMB: 5,
    accept: '.pdf,.doc,.docx',
  },
} as const;