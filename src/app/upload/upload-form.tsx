'use client';

import { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { UploadCloud, File as FileIcon, X, Loader2, Bot } from 'lucide-react';
import { evidenceIntegritySummary } from '@/ai/flows/evidence-integrity-summary';
import { cn } from '@/lib/utils';
import CopyButton from '@/components/copy-button';

const uploadSchema = z.object({
  evidenceTitle: z.string().min(1, 'Evidence title is required.'),
  caseId: z.string().min(1, 'Case ID is required.'),
  description: z.string().min(1, 'Description is required.'),
});

type UploadFormValues = z.infer<typeof uploadSchema>;

type UploadState = {
  progress: number;
  status: 'idle' | 'uploading' | 'analyzing' | 'success';
  txHash: string;
  fileHash: string;
  timestamp: string;
  aiSummary: string;
};

export default function UploadForm() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [uploadState, setUploadState] = useState<UploadState>({
    progress: 0,
    status: 'idle',
    txHash: '',
    fileHash: '',
    timestamp: '',
    aiSummary: '',
  });

  const { toast } = useToast();

  const form = useForm<UploadFormValues>({
    resolver: zodResolver(uploadSchema),
    defaultValues: { evidenceTitle: '', caseId: '', description: '' },
  });

  const handleFileChange = (selectedFile: File | null) => {
    if (selectedFile) {
      setFile(selectedFile);
      form.setValue('evidenceTitle', selectedFile.name);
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

  const onSubmit = async (data: UploadFormValues) => {
    if (!file) {
      toast({ variant: 'destructive', title: 'No file selected', description: 'Please select a file to upload.' });
      return;
    }

    setUploadState({ ...uploadState, status: 'uploading', progress: 0 });

    // Simulate upload progress
    const progressInterval = setInterval(() => {
      setUploadState(prev => ({ ...prev, progress: Math.min(prev.progress + 10, 90) }));
    }, 200);

    try {
      // Simulate network delay for upload
      await new Promise(resolve => setTimeout(resolve, 2000));
      clearInterval(progressInterval);
      setUploadState(prev => ({ ...prev, status: 'analyzing', progress: 95 }));

      // Convert file to data URI for GenAI flow
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = async () => {
        const dataUri = reader.result as string;
        
        // Call AI
        const aiResult = await evidenceIntegritySummary({
          evidenceDataUri: dataUri,
          description: data.description,
        });

        // Simulate blockchain registration
        await new Promise(resolve => setTimeout(resolve, 1000));

        const newTxHash = '0x' + Array(64).fill(0).map(() => Math.floor(Math.random()*16).toString(16)).join('');
        const newFileHash = '0x' + Array(64).fill(0).map(() => Math.floor(Math.random()*16).toString(16)).join('');
        const newTimestamp = new Date().toISOString();

        setUploadState({
          progress: 100,
          status: 'success',
          txHash: newTxHash,
          fileHash: newFileHash,
          timestamp: newTimestamp,
          aiSummary: aiResult.summary,
        });

        toast({
          title: '✅ Evidence Registered',
          description: `File ${file.name} successfully registered on the blockchain.`,
        });
      };
      reader.onerror = (error) => {
        throw new Error("Failed to read file.");
      }

    } catch (error) {
      console.error(error);
      setUploadState({ ...uploadState, status: 'idle', progress: 0 });
      toast({ variant: 'destructive', title: 'Upload Failed', description: 'An error occurred during the upload.' });
    }
  };
  
  const resetForm = () => {
    form.reset();
    setFile(null);
    setUploadState({
      progress: 0,
      status: 'idle',
      txHash: '',
      fileHash: '',
      timestamp: '',
      aiSummary: '',
    });
  }

  if (uploadState.status === 'success') {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>Upload Successful</CardTitle>
          <CardDescription>The evidence has been successfully registered and analyzed.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold">File Hash</h4>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="truncate">{uploadState.fileHash}</span>
              <CopyButton textToCopy={uploadState.fileHash} />
            </div>
          </div>
          <div>
            <h4 className="font-semibold">Blockchain Transaction</h4>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <a href="#" className="truncate text-primary hover:underline">{uploadState.txHash}</a>
              <CopyButton textToCopy={uploadState.txHash} />
            </div>
          </div>
          <div>
            <h4 className="font-semibold">Timestamp</h4>
            <p className="text-sm text-muted-foreground">{new Date(uploadState.timestamp).toLocaleString()}</p>
          </div>
          <Card className="bg-background/50">
            <CardHeader className="flex flex-row items-center gap-2 space-y-0 pb-2">
                <Bot className="h-5 w-5 text-primary" />
                <h4 className="font-semibold">AI Integrity Summary</h4>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground">{uploadState.aiSummary}</p>
            </CardContent>
          </Card>
          <Button onClick={resetForm} className="w-full">Upload Another File</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div
              onDrop={onDrop}
              onDragOver={e => { e.preventDefault(); e.stopPropagation(); setIsDragOver(true); }}
              onDragEnter={e => { e.preventDefault(); estopPropagation(); setIsDragOver(true); }}
              onDragLeave={e => { e.preventDefault(); e.stopPropagation(); setIsDragOver(false); }}
              className={cn(
                'relative flex flex-col items-center justify-center w-full p-8 border-2 border-dashed rounded-lg cursor-pointer hover:bg-muted/50 transition-colors',
                isDragOver ? 'border-primary bg-muted/50' : 'border-border'
              )}
            >
              <input
                id="file-upload"
                type="file"
                className="hidden"
                onChange={e => handleFileChange(e.target.files ? e.target.files[0] : null)}
                disabled={uploadState.status !== 'idle'}
              />
              {!file ? (
                <label htmlFor="file-upload" className="flex flex-col items-center justify-center w-full h-full cursor-pointer">
                  <UploadCloud className="w-10 h-10 mb-4 text-muted-foreground" />
                  <p className="mb-2 text-sm text-muted-foreground">
                    <span className="font-semibold text-primary">Click to upload</span> or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">Any file type, up to 500MB</p>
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="evidenceTitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Evidence Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Security Footage" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="caseId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Case ID</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., CASE-2024-001" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="A brief description of the evidence..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {uploadState.status !== 'idle' && (
              <div className="space-y-2">
                <Progress value={uploadState.progress} />
                <p className="text-sm text-muted-foreground text-center">
                  {uploadState.status === 'uploading' && `Uploading file... ${uploadState.progress}%`}
                  {uploadState.status === 'analyzing' && 'Analyzing evidence with AI...'}
                </p>
              </div>
            )}

            <Button type="submit" className="w-full" disabled={!file || uploadState.status !== 'idle'}>
              {uploadState.status !== 'idle' ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : null}
              {uploadState.status === 'idle' ? 'Upload & Register on Blockchain' : 'Processing...'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
