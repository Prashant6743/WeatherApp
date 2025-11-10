"use client";

import { searchCity } from '@/app/actions';
import { Input } from '@/components/ui/input';
import { useRef } from 'react';
import { SubmitButton } from './SubmitButton';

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
