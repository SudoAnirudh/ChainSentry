'use client';

import { useState, useCallback, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { UploadCloud, File as FileIcon, X, Loader2, BadgeCheck, BadgeX } from 'lucide-react';
import { cn } from '@/lib/utils';
import CopyButton from '@/components/copy-button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

type VerificationStatus = 'idle' | 'verifying' | 'authentic' | 'tampered';

type VerificationResult = {
  status: VerificationStatus;
  filename: string;
  hashMatch: boolean;
  blockNumber: string;
  timestamp: string;
  originalTxHash: string;
};

export default function VerifyForm() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { toast } = useToast();

  const handleFileChange = (selectedFile: File | null) => {
    if (selectedFile) {
      setFile(selectedFile);
      setResult(null);
    }
  };

  const onDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
setIsDragOver(false);
    if (event.dataTransfer.files && event.dataTransfer.files.length > 0) {
      handleFileChange(event.dataTransfer.files[0]);
      event.dataTransfer.clearData();
    }
  }, []);

  const handleVerification = async () => {
    if (!file) {
      toast({ variant: 'destructive', title: 'No file selected', description: 'Please select a file to verify.' });
      return;
    }

    setIsLoading(true);
    setResult(null);

    // Simulate verification process
    await new Promise(resolve => setTimeout(resolve, 2000));

    const isAuthentic = Math.random() > 0.3; // 70% chance of being authentic

    setResult({
      status: isAuthentic ? 'authentic' : 'tampered',
      filename: file.name,
      hashMatch: isAuthentic,
      blockNumber: Math.floor(Math.random() * 1000000).toString(),
      timestamp: new Date(Date.now() - Math.random() * 1000 * 3600 * 24 * 30).toISOString(),
      originalTxHash: '0x' + Array(64).fill(0).map(() => Math.floor(Math.random()*16).toString(16)).join(''),
    });

    setIsLoading(false);
  };

  const VerificationResultCard = useMemo(() => {
    if (!result) return null;

    const isAuthentic = result.status === 'authentic';
    const variant = isAuthentic ? 'default' : 'destructive';
    const Icon = isAuthentic ? BadgeCheck : BadgeX;
    const title = isAuthentic ? 'Authentic Evidence' : 'Tampered Evidence';
    const description = isAuthentic
      ? `The file "${result.filename}" is authentic and its hash matches the blockchain record.`
      : `The file "${result.filename}" appears to have been tampered with. The hash does not match the blockchain record.`;

    return (
      <Alert variant={variant} className={cn(isAuthentic ? 'border-green-500/50 text-green-500' : '')}>
        <Icon className="h-5 w-5" />
        <AlertTitle className="text-lg font-semibold">{title}</AlertTitle>
        <AlertDescription className="mt-2">
          {description}
          <div className="mt-4 space-y-2 text-sm">
            <p><strong>Hash Match:</strong> <span className={cn(isAuthentic ? 'text-green-400' : 'text-red-400')}>{result.hashMatch ? 'Yes' : 'No'}</span></p>
            <p><strong>Block Number:</strong> {result.blockNumber}</p>
            <p><strong>Original Timestamp:</strong> {new Date(result.timestamp).toLocaleString()}</p>
            <div className="flex items-center">
              <strong>Original Tx:</strong>
              <a href="#" className="ml-2 truncate text-primary hover:underline">{result.originalTxHash.substring(0,20)}...</a>
              <CopyButton textToCopy={result.originalTxHash} />
            </div>
          </div>
        </AlertDescription>
      </Alert>
    );
  }, [result]);

  const reset = () => {
    setFile(null);
    setResult(null);
  }

  return (
    <Card className="w-full">
      <CardContent className="p-6 space-y-6">
        {!result && (
          <>
            <div
              onDrop={onDrop}
              onDragOver={e => { e.preventDefault(); e.stopPropagation(); setIsDragOver(true); }}
              onDragEnter={e => { e.preventDefault(); e.stopPropagation(); setIsDragOver(true); }}
              onDragLeave={e => { e.preventDefault(); e.stopPropagation(); setIsDragOver(false); }}
              className={cn(
                'relative flex flex-col items-center justify-center w-full p-8 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors',
                isDragOver ? 'border-primary bg-muted/50' : 'border-border'
              )}
            >
              <input
                id="file-verify"
                type="file"
                className="hidden"
                onChange={e => handleFileChange(e.target.files ? e.target.files[0] : null)}
                disabled={isLoading}
              />
              {!file ? (
                <label htmlFor="file-verify" className="flex flex-col items-center justify-center w-full h-full cursor-pointer">
                  <UploadCloud className="w-10 h-10 mb-4 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground">
                    <span className="font-semibold text-primary">Click to select file</span> or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">File to verify</p>
                </label>
              ) : (
                <div className="text-center">
                  <FileIcon className="w-10 h-10 mx-auto mb-4 text-primary" />
                  <p className="font-semibold">{file.name}</p>
                  <p className="text-sm text-muted-foreground">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute top-2 right-2 rounded-full h-7 w-7"
                    onClick={() => setFile(null)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              )}
            </div>
            <Button onClick={handleVerification} disabled={!file || isLoading} className="w-full">
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Verify Authenticity
            </Button>
          </>
        )}
        {VerificationResultCard}
        {result && <Button onClick={reset} className="w-full" variant="outline">Verify Another File</Button>}
      </CardContent>
    </Card>
  );
}
