'use client';

import type { Dispatch, SetStateAction } from 'react';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { FileUploader } from './file-uploader';

type SourceInputProps = {
  title: string;
  sourceType: 'url' | 'file';
  setSourceType: Dispatch<SetStateAction<'url' | 'file'>>;
  content: string;
  setContent: Dispatch<SetStateAction<string>>;
};

function UrlInput({
  value,
  onChange,
  sourceType,
}: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  sourceType: 'url' | 'file';
}) {
  return (
    <Input
      type="url"
      placeholder="https://example.com"
      value={sourceType === 'url' ? value : ''}
      onChange={onChange}
      className="mt-2"
    />
  );
}

export function SourceInput({ title, sourceType, setSourceType, content, setContent }: SourceInputProps) {
  
  const handleFileRead = (fileContent: string) => {
    setContent(fileContent);
  };
  
  const handleFileRemove = () => {
    setContent('');
  };

  return (
    <div className="space-y-4">
      <h2 className="text-center font-headline text-2xl text-primary">{title}</h2>
      <Tabs 
        value={sourceType} 
        onValueChange={(value) => {
          setSourceType(value as 'url' | 'file');
          setContent('');
        }}
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="url">URL</TabsTrigger>
          <TabsTrigger value="file">File</TabsTrigger>
        </TabsList>
        <TabsContent value="url">
          <UrlInput
            sourceType={sourceType}
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </TabsContent>
        <TabsContent value="file">
          <FileUploader onFileRead={handleFileRead} onFileRemove={handleFileRemove} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
