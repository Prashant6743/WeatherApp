import { searchCity } from '@/app/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

export function SearchForm() {
  return (
    <form action={searchCity} className="flex w-full max-w-sm items-center space-x-2">
      <Input 
        type="text" 
        name="city" 
        placeholder="Search for a city..."
        aria-label="Search for a city"
        required 
        suppressHydrationWarning
      />
      <Button type="submit" size="icon" aria-label="Search">
        <Search className="h-4 w-4" />
      </Button>
    </form>
  );
}
