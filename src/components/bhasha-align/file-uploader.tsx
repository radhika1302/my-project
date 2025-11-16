'use client';

import { useState, useRef } from 'react';
import { UploadCloud, FileText, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

type FileUploaderProps = {
  onFileRead: (content: string) => void;
  onFileRemove: () => void;
};

export function FileUploader({ onFileRead, onFileRemove }: FileUploaderProps) {
  const [fileName, setFileName] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFile = (file: File) => {
    if (file) {
      if (file.type !== 'text/plain') {
        toast({
            variant: 'destructive',
            title: 'Invalid File Type',
            description: 'Only .txt files are supported at the moment.',
        });
        return;
      }
      
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        onFileRead(content);
        setFileName(file.name);
      };
      reader.onerror = () => {
        toast({
            variant: 'destructive',
            title: 'File Read Error',
            description: 'Could not read the selected file.',
        });
      };
      reader.readAsText(file);
    }
  };

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  };
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };
  
  const removeFile = () => {
    setFileName(null);
    onFileRemove();
    if (inputRef.current) {
        inputRef.current.value = "";
    }
  }

  if (fileName) {
    return (
      <div className="mt-2 flex h-32 items-center justify-center rounded-lg border-2 border-dashed border-primary/50 bg-card p-4">
        <div className="flex flex-col items-center gap-2 text-center">
            <FileText className="h-10 w-10 text-primary" />
            <p className="text-sm font-medium text-foreground truncate max-w-[200px]">{fileName}</p>
            <Button variant="ghost" size="sm" className="h-auto p-1 text-destructive" onClick={removeFile}>
                <X className="h-4 w-4 mr-1"/> Remove
            </Button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "mt-2 flex h-32 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed bg-card p-4 text-center transition-colors",
        isDragging ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
      )}
      onClick={() => inputRef.current?.click()}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept=".txt"
        onChange={(e) => e.target.files && handleFile(e.target.files[0])}
      />
      <UploadCloud className="h-10 w-10 text-muted-foreground" />
      <p className="mt-2 text-sm text-muted-foreground">
        <span className="font-semibold text-primary">Click to upload</span> or drag and drop
      </p>
      <p className="text-xs text-muted-foreground">TXT files only</p>
    </div>
  );
}
