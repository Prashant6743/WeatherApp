"use client";

import { searchCity } from '@/app/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { useFormStatus } from 'react-dom';
import { useRef } from 'react';

function SubmitButton() {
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

export function SearchForm() {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <form 
      ref={formRef}
      action={async (formData) => {
        await searchCity(formData);
        formRef.current?.reset();
      }} 
      className="flex w-full max-w-sm items-center space-x-2"
    >
      <Input 
        type="text" 
        name="city" 
        placeholder="Search for a city..."
        aria-label="Search for a city"
        required 
        suppressHydrationWarning
      />
      <SubmitButton />
    </form>
  );
}
