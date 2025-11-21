'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, ShieldCheck, ShieldX } from 'lucide-react';
import { performVerification } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  document: z
    .any()
    .refine(
      (files) => files instanceof FileList && files.length === 1,
      'Document is required.'
    ),
  metadata: z.string().min(10, 'Metadata must be at least 10 characters.'),
});

type VerificationResult = {
  assessment: string;
  isTampered: boolean;
} | null;

export function DocumentVerificationForm() {
  const [isPending, startTransition] = useTransition();
  const [result, setResult] = useState<VerificationResult>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      metadata: '',
    },
  });
  const fileRef = form.register('document');

  const fileToDataUri = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    setResult(null);

    startTransition(async () => {
      try {
        const file = values.document[0];
        const dataUri = await fileToDataUri(file);

        const response = await performVerification({
          documentDataUri: dataUri,
          metadata: values.metadata,
        });

        if (response.error) {
          toast({
            variant: 'destructive',
            title: 'Verification Error',
            description: response.error,
          });
        } else if (response.data) {
          setResult(response.data);
        }
      } catch (e) {
        toast({
          variant: 'destructive',
          title: 'Unexpected Error',
          description: 'An unexpected error occurred. Please try again.',
        });
      }
    });
  };

  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="document"
            render={() => (
              <FormItem>
                <FormLabel>Election Document</FormLabel>
                <FormControl>
                  <Input type="file" accept="image/*,.pdf" {...fileRef} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="metadata"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Document Metadata</FormLabel>
                <FormControl>
                  <Textarea
                    placeholder="Paste the document's metadata record here..."
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isPending} className="w-full">
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            Verify Document
          </Button>
        </form>
      </Form>

      {isPending && (
        <div className="mt-6 flex flex-col items-center justify-center space-y-2 rounded-lg border border-dashed py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">
            AI is analyzing the document... Please wait.
          </p>
        </div>
      )}

      {result && (
        <Card className="mt-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {result.isTampered ? (
                  <ShieldX className="h-6 w-6 text-destructive" />
                ) : (
                  <ShieldCheck className="h-6 w-6 text-green-600" />
                )}
                <CardTitle>Verification Result</CardTitle>
              </div>
              {result.isTampered ? (
                <Badge variant="destructive">Tampered</Badge>
              ) : (
                <Badge className="border-green-600 bg-green-100 text-green-700 dark:border-green-400 dark:bg-green-950 dark:text-green-400">
                  Verified
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent>
            <h4 className="font-semibold text-foreground">AI Assessment:</h4>
            <p className="text-sm text-muted-foreground">
              {result.assessment}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
