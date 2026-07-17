import { useOptions } from '@/hooks/useOptions';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RotateCcw, Plus, X, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { PresetsPanel } from '@/components/PresetsPanel';
import { useLanguage } from '@/hooks/useLanguage';

export default function Options() {
  const { options, updateOption, resetOptions, setOptions } = useOptions();
  const [newBlacklist, setNewBlacklist] = useState('');
  const { t } = useLanguage();

  const handleAddBlacklist = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && newBlacklist.trim()) {
      e.preventDefault();
      if (!options.blacklist.includes(newBlacklist.trim())) {
        updateOption('blacklist', [...options.blacklist, newBlacklist.trim()]);
      }
      setNewBlacklist('');
    }
  };

  const removeBlacklist = (item: string) => {
    updateOption('blacklist', options.blacklist.filter(i => i !== item));
  };

  const BooleanOption = ({ 
    id, 
    label, 
    description, 
    value 
  }: { 
    id: keyof typeof options; 
    label: string; 
    description: string; 
    value: boolean 
  }) => (
    <div className="flex flex-row items-center justify-between rounded-lg border p-4 hover:bg-muted/50 transition-colors">
      <div className="space-y-0.5 pr-4">
        <Label htmlFor={id as string} className="text-base font-medium cursor-pointer">{label}</Label>
        <p className="text-sm text-muted-foreground">
          {description}
        </p>
      </div>
      <Switch
        id={id as string}
        checked={value}
        onCheckedChange={(c) => updateOption(id as any, c)}
      />
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto p-6 lg:p-8 space-y-8 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">{t('Options')}</h1>
          <p className="text-muted-foreground mt-1">
            Customize how RTLCSS processes your stylesheets. Options apply immediately to the playground.
          </p>
        </div>
        <Button variant="outline" onClick={resetOptions} className="gap-2">
          <RotateCcw size={16} />
          Reset to Defaults
        </Button>
      </div>

      <PresetsPanel currentOptions={options} setOptions={setOptions} />

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Processing</CardTitle>
            <CardDescription>Control what parts of the CSS get evaluated.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <BooleanOption 
              id="processUrls" 
              label="Process URLs" 
              description="Update directional strings in url() values (e.g., bg-left.png to bg-right.png)" 
              value={options.processUrls} 
            />
            <BooleanOption 
              id="processRuleNames" 
              label="Process Rule Names" 
              description="Rename selectors containing directional words" 
              value={options.processRuleNames} 
            />
            <BooleanOption 
              id="processDeclarationValues" 
              label="Process Declarations" 
              description="Evaluate and flip declaration values (the core feature)" 
              value={options.processDeclarationValues} 
            />
            <BooleanOption 
              id="useCalc" 
              label="Use Calc()" 
              description="Use CSS calc() functions for flipping numeric values where appropriate" 
              value={options.useCalc} 
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Autofix & Clean</CardTitle>
            <CardDescription>Rules for identifiers and output formatting.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <BooleanOption 
              id="autoRename" 
              label="Auto Rename" 
              description="Automatically rename occurrences of left/right in selectors and property names" 
              value={options.autoRename} 
            />
            <BooleanOption 
              id="autoRenameStrict" 
              label="Strict Rename" 
              description="Only rename identifiers that are whole words (prevents renaming 'leftarrow' to 'rightarrow')" 
              value={options.autoRenameStrict} 
            />
            <BooleanOption 
              id="greedy" 
              label="Greedy Swapping" 
              description="Treat every word as a potential target to be swapped, rather than full property values" 
              value={options.greedy} 
            />
            <BooleanOption 
              id="clean" 
              label="Clean Output" 
              description="Remove all RTLCSS control comments from the generated output" 
              value={options.clean} 
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Blacklist</CardTitle>
          <CardDescription>Property names that should completely bypass processing.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2 min-h-12 p-3 border rounded-md bg-muted/10">
              {options.blacklist.length === 0 ? (
                <span className="text-sm text-muted-foreground italic flex items-center">
                  No blacklisted properties
                </span>
              ) : (
                options.blacklist.map((item) => (
                  <span 
                    key={item} 
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground border border-border"
                  >
                    {item}
                    <button 
                      onClick={() => removeBlacklist(item)}
                      className="text-muted-foreground hover:text-foreground rounded-full focus:outline-none focus:ring-2 focus:ring-ring"
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))
              )}
            </div>
            <div className="flex max-w-sm items-center space-x-2">
              <Input
                placeholder="Type property name and press Enter..."
                value={newBlacklist}
                onChange={(e) => setNewBlacklist(e.target.value)}
                onKeyDown={handleAddBlacklist}
              />
              <Button 
                type="button" 
                size="sm" 
                className="shrink-0"
                onClick={() => {
                  if (newBlacklist.trim() && !options.blacklist.includes(newBlacklist.trim())) {
                    updateOption('blacklist', [...options.blacklist, newBlacklist.trim()]);
                    setNewBlacklist('');
                  }
                }}
              >
                <Plus size={16} className="mr-1" /> Add
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-medium text-foreground">Advanced Map Options Not Included</p>
          <p className="text-muted-foreground mt-1">
            The complex <code className="font-mono bg-background/50 px-1 py-0.5 rounded">stringMap</code> and plugin API options are available in the RTLCSS Node.js CLI but are simplified here for the web playground.
          </p>
        </div>
      </div>
    </div>
  );
}
