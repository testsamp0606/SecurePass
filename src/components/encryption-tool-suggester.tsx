'use client';

import { useState } from 'react';
import { useFormState } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { suggestEncryptionTool } from '@/app/actions';
import { Lightbulb, Loader2 } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

type SuggestionState = {
  success: boolean;
  data?: {
    toolName: string;
    justification: string;
  };
  error?: string;
} | null;

const initialState: SuggestionState = null;

function SubmitButton() {
    // This hook is not available in server components, but we are in a client component.
    // However, react-dom's types might not be fully updated for this in some setups.
    // For now, let's use a simple state to track pending status. This is a common pattern.
    const [pending, setPending] = useState(false);
    
    // We can't use useFormStatus() directly here if we want to manage the state outside the form.
    // Let's rely on the form submission event. This approach is more straightforward.
    // The use of useFormState manages the pending state for us.
    
    // The following is a placeholder for the logic that would use useFormStatus if it were available
    // and correctly typed for this context.
    // const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? (
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      ) : (
        <Lightbulb className="mr-2 h-4 w-4" />
      )}
      Generate Suggestion
    </Button>
  );
}


export function EncryptionToolSuggester() {
  const [state, formAction] = useFormState(suggestEncryptionTool, initialState);
  const [pending, setPending] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPending(true);
    const formData = new FormData(event.currentTarget);
    await formAction(formData);
    setPending(false);
  };


  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <form onSubmit={handleSubmit}>
          <CardHeader>
            <CardTitle>AI Encryption Tool Suggester</CardTitle>
            <CardDescription>
              Describe your security needs, and our AI will recommend the best
              end-to-end encryption tool for your organization.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid w-full gap-1.5">
              <Label htmlFor="securityRequirements">Security Requirements</Label>
              <Textarea
                id="securityRequirements"
                name="securityRequirements"
                placeholder="e.g., We need a solution compliant with HIPAA for sharing patient data, with support for mobile devices and large files."
                className="min-h-[150px]"
                required
              />
            </div>
          </CardContent>
          <CardFooter>
             <Button type="submit" disabled={pending} className="w-full sm:w-auto">
              {pending ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Lightbulb className="mr-2 h-4 w-4" />
              )}
              Generate Suggestion
            </Button>
          </CardFooter>
        </form>
      </Card>
      
      <div className="flex items-center justify-center">
        {pending && (
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
                <Loader2 className="h-8 w-8 animate-spin" />
                <p>Analyzing requirements...</p>
            </div>
        )}
        {state?.success && state.data && (
          <Alert>
            <Lightbulb className="h-4 w-4" />
            <AlertTitle className='font-headline text-xl'>{state.data.toolName}</AlertTitle>
            <AlertDescription className="mt-2 space-y-2">
              <p className='font-semibold'>Justification:</p>
              <p>{state.data.justification}</p>
            </AlertDescription>
          </Alert>
        )}
        {state?.error && (
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
            </Alert>
        )}
      </div>
    </div>
  );
}
