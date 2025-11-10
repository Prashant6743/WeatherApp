"use client";

import { useFormStatus } from 'react-dom';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

export function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" size="icon" aria-label="Search" disabled={pending}>
      {pending ? (
        <span className="animate-spin h-4 w-4 border-2 border-background border-t-transparent rounded-full" />
      ) : (
        <Search className="h-4 w-4" />
      )}
    </Button>
  );
}
