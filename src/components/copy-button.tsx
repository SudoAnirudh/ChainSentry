'use client';

import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Copy } from 'lucide-react';
import type { FC } from 'react';

type CopyButtonProps = {
  textToCopy: string;
};

const CopyButton: FC<CopyButtonProps> = ({ textToCopy }) => {
  const { toast } = useToast();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(textToCopy);
      toast({
        title: 'Copied to clipboard',
        description: 'The hash has been copied to your clipboard.',
      });
    } catch (err) {
      toast({
        variant: 'destructive',
        title: 'Failed to copy',
        description: 'Could not copy the text to your clipboard.',
      });
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleCopy}
      aria-label="Copy to clipboard"
    >
      <Copy className="h-4 w-4" />
    </Button>
  );
};

export default CopyButton;
