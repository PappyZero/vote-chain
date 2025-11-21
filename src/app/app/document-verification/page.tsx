import { DocumentVerificationForm } from '@/components/document-verification-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info } from 'lucide-react';

export default function DocumentVerificationPage() {
  return (
    <>
      <div className="flex items-center">
        <h1 className="font-headline text-lg font-semibold md:text-2xl">
          Document Integrity Verification
        </h1>
      </div>
      <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
        <div className="flex w-full flex-col items-center justify-center gap-4 p-4 text-center">
          <Card className="w-full max-w-3xl">
            <CardHeader>
              <CardTitle className="font-headline">
                Verify Election Document
              </CardTitle>
              <CardDescription>
                Upload an official document (e.g., EC8A) and its metadata to
                verify its integrity using AI.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Alert className="mb-4 text-left">
                <Info className="h-4 w-4" />
                <AlertTitle>How it works</AlertTitle>
                <AlertDescription>
                  The AI analyzes the document content and compares it against
                  the provided metadata to detect discrepancies, anomalies, or
                  signs of tampering.
                </AlertDescription>
              </Alert>
              <DocumentVerificationForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
