'use client';

import { useActionState, useState } from 'react';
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

export function EncryptionToolSuggester() {
  // useActionState is the React 19 replacement for useFormState
  // It returns [state, formAction, isPending]
  const [state, formAction, isPending] = useActionState(
    suggestEncryptionTool,
    initialState
  );

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <form action={formAction}>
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
            <Button
              type="submit"
              disabled={isPending}
              className="w-full sm:w-auto"
            >
              {isPending ? (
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
        {isPending && (
          <div className="flex flex-col items-center gap-2 text-muted-foreground">
            <Loader2 className="h-8 w-8 animate-spin" />
            <p>Analyzing requirements...</p>
          </div>
        )}
        {!isPending && state?.success && state.data && (
          <Alert>
            <Lightbulb className="h-4 w-4" />
            <AlertTitle className="font-headline text-xl">
              {state.data.toolName}
            </AlertTitle>
            <AlertDescription className="mt-2 space-y-2">
              <p className="font-semibold">Justification:</p>
              <p>{state.data.justification}</p>
            </AlertDescription>
          </Alert>
        )}
        {!isPending && state?.error && (
          <Alert variant="destructive">
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.error}</AlertDescription>
          </Alert>
        )}
      </div>
    </div>
  );
}
