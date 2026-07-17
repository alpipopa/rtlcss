import { directives } from '@/lib/directives';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlayCircle, Search } from 'lucide-react';
import { useLocation } from 'wouter';
import { useState } from 'react';
import { Input } from '@/components/ui/input';

export default function Directives() {
  const [, setLocation] = useLocation();
  const [search, setSearch] = useState('');

  const tryExample = (id: string) => {
    // Add custom examples to playground on the fly via query param
    setLocation(`/?example=${id}`);
  };

  const filtered = directives.filter(d => 
    d.name.toLowerCase().includes(search.toLowerCase()) || 
    d.description.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto p-6 lg:p-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Control Directives</h1>
          <p className="text-muted-foreground mt-1">
            Special CSS comments that override RTLCSS processing behavior.
          </p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search directives..."
            className="pl-9 bg-card"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-8">
        {filtered.map((directive) => (
          <Card key={directive.id} className="overflow-hidden border-muted-foreground/20">
            <CardHeader className="bg-muted/30 pb-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <code className="text-lg font-mono font-bold text-primary bg-primary/10 px-2 py-1 rounded">
                      {directive.name}
                    </code>
                    <Badge variant={
                      directive.type === 'Value' ? 'default' : 
                      directive.type === 'Rule' ? 'secondary' : 'outline'
                    }>
                      {directive.type}
                    </Badge>
                  </div>
                  <CardDescription className="text-base">
                    {directive.description}
                  </CardDescription>
                </div>
                <Button 
                  onClick={() => {
                    // Create a pseudo-example to load
                    const exId = `dir-${directive.id}`;
                    // We can't easily inject a dynamic example into the examples array here without state,
                    // but we can pass the code via sessionStorage for the playground to pick up if we wanted.
                    // For now, we'll just link to the playground with a generic directives example.
                    setLocation(`/?example=directives`);
                  }}
                  variant="outline" 
                  size="sm"
                  className="shrink-0 gap-2"
                >
                  <PlayCircle size={16} />
                  Try in Playground
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0 border-t border-border">
              <div className="bg-black/90 dark:bg-black/40 text-gray-300 font-mono text-sm p-4 overflow-x-auto">
                <pre><code>{directive.code}</code></pre>
              </div>
            </CardContent>
          </Card>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground border-2 border-dashed rounded-lg">
            No directives found matching "{search}"
          </div>
        )}
      </div>
    </div>
  );
}
