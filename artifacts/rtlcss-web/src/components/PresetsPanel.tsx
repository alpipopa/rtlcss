import { useState } from 'react';
import { usePresets } from '@/hooks/usePresets';
import { RTLCSSOptions } from '@/hooks/useOptions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X, Save } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/hooks/useLanguage';

interface PresetsPanelProps {
  currentOptions: RTLCSSOptions;
  setOptions: (options: RTLCSSOptions) => void;
}

export function PresetsPanel({ currentOptions, setOptions }: PresetsPanelProps) {
  const { presets, savePreset, deletePreset } = usePresets();
  const [newPresetName, setNewPresetName] = useState('');
  const { t } = useLanguage();

  const handleSave = () => {
    if (newPresetName.trim()) {
      savePreset(newPresetName.trim(), currentOptions);
      setNewPresetName('');
    }
  };

  return (
    <Card className="mb-6 border-primary/20 bg-primary/5">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">{t('Presets')}</CardTitle>
        <CardDescription>Save and apply RTLCSS configuration presets</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            {presets.map(preset => (
              <div 
                key={preset.id} 
                className="flex items-center bg-card border rounded-full pl-3 pr-1 py-1 text-sm shadow-sm"
              >
                <button 
                  className="font-medium hover:text-primary transition-colors pr-2"
                  onClick={() => setOptions(preset.options)}
                >
                  {preset.name}
                </button>
                {!preset.isBuiltIn && (
                  <button 
                    onClick={() => deletePreset(preset.id)}
                    className="p-1 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </div>
            ))}
          </div>
          
          <div className="flex gap-2 max-w-sm">
            <Input 
              placeholder="Preset Name..." 
              value={newPresetName} 
              onChange={e => setNewPresetName(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSave()}
              className="h-8 bg-background"
            />
            <Button size="sm" onClick={handleSave} disabled={!newPresetName.trim()} className="h-8">
              <Save className="w-4 h-4 mr-1" /> Save Current
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
