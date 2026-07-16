'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, X, File, Image, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { validateFileType, validateFileSize, FILE_CONSTRAINTS } from '@/hooks/use-file-upload';

interface FileUploadProps {
  onUpload: (file: File) => Promise<any>;
  accept?: string;
  maxSizeMB?: number;
  allowedTypes?: string[];
  disabled?: boolean;
  className?: string;
  placeholder?: string;
  showPreview?: boolean;
  multiple?: boolean;
}

export function FileUpload({
  onUpload,
  accept,
  maxSizeMB = 10,
  allowedTypes,
  disabled = false,
  className = '',
  placeholder = 'Glissez un fichier ici ou cliquez pour sélectionner',
  showPreview = true,
  multiple = false,
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsDragging(true);
    }
  }, [disabled]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const validateFile = useCallback((file: File): string | null => {
    // Check file size
    if (!validateFileSize(file, maxSizeMB)) {
      return `Le fichier dépasse la taille maximale de ${maxSizeMB}MB`;
    }

    // Check file type if specified
    if (allowedTypes && allowedTypes.length > 0) {
      if (!validateFileType(file, allowedTypes)) {
        return 'Type de fichier non autorisé';
      }
    }

    return null;
  }, [maxSizeMB, allowedTypes]);

  const handleFiles = useCallback(async (files: FileList) => {
    setError(null);
    
    const fileArray = Array.from(files);
    if (fileArray.length === 0) return;

    const file = fileArray[0]; // For now, handle single file

    // Validate
    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      return;
    }

    setUploadedFile(file);
    setIsUploading(true);
    setUploadProgress(0);

    // Generate preview for images
    if (showPreview && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }

    try {
      await onUpload(file);
      setUploadProgress(100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
      setUploadedFile(null);
      setPreview(null);
    } finally {
      setIsUploading(false);
    }
  }, [validateFile, onUpload, showPreview]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (disabled) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  }, [disabled, handleFiles]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
    }
  }, [handleFiles]);

  const handleRemove = useCallback(() => {
    setUploadedFile(null);
    setPreview(null);
    setError(null);
    setUploadProgress(0);
  }, []);

  const getFileIcon = (file: File) => {
    if (file.type.startsWith('image/')) {
      return <Image className="h-8 w-8 text-blue-500" />;
    }
    if (file.type === 'application/pdf') {
      return <FileText className="h-8 w-8 text-red-500" />;
    }
    return <File className="h-8 w-8 text-gray-500" />;
  };

  return (
    <div className={`w-full ${className}`}>
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer
          transition-all duration-200 ease-in-out
          ${isDragging ? 'border-primary bg-primary/5' : 'border-gray-300 hover:border-primary/50'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
          ${error ? 'border-red-500 bg-red-50' : ''}
        `}
      >
        <input
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={handleInputChange}
          disabled={disabled || isUploading}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
        />

        {!uploadedFile ? (
          <div className="space-y-4">
            <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Upload className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700">{placeholder}</p>
              <p className="text-xs text-gray-500 mt-1">
                Formats acceptés: {accept || 'tous les fichiers'} (max {maxSizeMB}MB)
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {preview && showPreview ? (
              <div className="relative mx-auto max-w-xs">
                <img
                  src={preview}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
            ) : (
              <div className="mx-auto w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center">
                {getFileIcon(uploadedFile)}
              </div>
            )}

            <div>
              <p className="text-sm font-medium text-gray-700">{uploadedFile.name}</p>
              <p className="text-xs text-gray-500 mt-1">
                {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>

            {isUploading && (
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <motion.div
                  className="bg-primary h-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${uploadProgress}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>
            )}

            {!isUploading && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleRemove();
                }}
                className="mt-2"
              >
                <X className="h-4 w-4 mr-2" />
                Supprimer
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-2 flex items-center gap-2 text-sm text-red-600"
          >
            <AlertCircle className="h-4 w-4" />
            <span>{error}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success message */}
      <AnimatePresence>
        {uploadedFile && !isUploading && !error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-2 flex items-center gap-2 text-sm text-green-600"
          >
            <CheckCircle className="h-4 w-4" />
            <span>Fichier uploadé avec succès</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}