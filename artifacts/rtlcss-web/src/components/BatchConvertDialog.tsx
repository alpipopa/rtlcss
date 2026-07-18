import { useRef, useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Layers, CheckCircle2, XCircle, Clock, Download, Trash2, FolderOpen } from 'lucide-react';
import { RTLCSSOptions } from '@/hooks/useOptions';
import rtlcss from 'rtlcss';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

interface BatchConvertDialogProps {
  options: RTLCSSOptions;
}

type FileStatus = 'pending' | 'done' | 'error';

interface FileItem {
  name: string;
  size: number;
  content: string;
  output?: string;
  error?: string;
  status: FileStatus;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return bytes + ' B';
  return (bytes / 1024).toFixed(1) + ' KB';
}

function rtlName(name: string): string {
  return name.replace(/\.css$/, '.rtl.css');
}

function progressLabel(current: number, total: number): string {
  return 'Processing ' + current + '/' + total + '...';
}

export function BatchConvertDialog({ options }: BatchConvertDialogProps) {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressCount, setProgressCount] = useState(0);
  const dropRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const readFile = (file: File): Promise<FileItem> =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        resolve({
          name: file.name,
          size: file.size,
          content: (e.target?.result as string) || '',
          status: 'pending',
        });
      };
      reader.readAsText(file);
    });

  const addFiles = async (fileList: FileList) => {
    const cssFiles = Array.from(fileList).filter((f) => f.name.endsWith('.css'));
    const items = await Promise.all(cssFiles.map(readFile));
    setFiles((prev) => {
      const existingNames = new Set(prev.map((f) => f.name));
      return [...prev, ...items.filter((i) => !existingNames.has(i.name))];
    });
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files.length > 0) addFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) addFiles(e.target.files);
  };

  const rtlProcess = (rtlcss as unknown as { process: (s: string, o: object) => string }).process;

  const convertAll = async () => {
    setIsProcessing(true);
    setProgressCount(0);
    const updated: FileItem[] = [...files];
    for (let i = 0; i < updated.length; i++) {
      const item = updated[i];
      if (item.status === 'done') {
        setProgressCount(i + 1);
        continue;
      }
      try {
        const output = rtlProcess(item.content, options as unknown as object);
        updated[i] = { ...item, output, status: 'done' };
      } catch (err) {
        updated[i] = { ...item, error: String(err), status: 'error' };
      }
      setProgressCount(i + 1);
      setFiles([...updated]);
    }
    setFiles([...updated]);
    setIsProcessing(false);
  };

  const allDone = files.length > 0 && files.every((f) => f.status === 'done' || f.status === 'error');

  const downloadZip = async () => {
    const zip = new JSZip();
    for (const file of files) {
      if (file.status === 'done' && file.output !== undefined) {
        zip.file(rtlName(file.name), file.output);
      }
    }
    const blob = await zip.generateAsync({ type: 'blob' });
    saveAs(blob, 'rtl-converted.zip');
  };

  const clearAll = () => {
    setFiles([]);
    setProgressCount(0);
  };

  return (
    <Dialog>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
              <Layers className="h-4 w-4" />
              <span className="sr-only">Batch Convert</span>
            </Button>
          </DialogTrigger>
        </TooltipTrigger>
        <TooltipContent>Batch Convert</TooltipContent>
      </Tooltip>

      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Batch Convert CSS Files</DialogTitle>
        </DialogHeader>

        <div
          ref={dropRef}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          className="border-2 border-dashed rounded-lg p-6 text-center cursor-pointer hover:border-primary transition-colors"
          onClick={() => inputRef.current?.click()}
        >
          <FolderOpen className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">Drop .css files here or click to browse</p>
          <input
            ref={inputRef}
            type="file"
            accept=".css"
            multiple
            className="hidden"
            onChange={handleFileInput}
          />
        </div>

        {files.length > 0 && (
          <>
            <ScrollArea className="h-48 rounded-md border">
              <div className="p-2 space-y-1">
                {files.map((file) => (
                  <div key={file.name} className="flex items-center justify-between px-2 py-1 rounded hover:bg-muted text-sm">
                    <div className="flex items-center gap-2 min-w-0">
                      {file.status === 'pending' && <Clock className="h-4 w-4 text-muted-foreground flex-shrink-0" />}
                      {file.status === 'done' && <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0" />}
                      {file.status === 'error' && <XCircle className="h-4 w-4 text-red-500 flex-shrink-0" />}
                      <span className="truncate font-mono">{file.name}</span>
                    </div>
                    <span className="text-muted-foreground ml-2 flex-shrink-0">{formatSize(file.size)}</span>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="flex items-center gap-2 flex-wrap">
              <Button onClick={convertAll} disabled={isProcessing} size="sm">
                {isProcessing ? progressLabel(progressCount, files.length) : 'Convert All'}
              </Button>
              {allDone && (
                <Button onClick={downloadZip} size="sm" variant="outline">
                  <Download className="h-4 w-4 mr-1" />
                  Download ZIP
                </Button>
              )}
              <Button onClick={clearAll} size="sm" variant="ghost" disabled={isProcessing}>
                <Trash2 className="h-4 w-4 mr-1" />
                Clear
              </Button>
              <span className="text-xs text-muted-foreground ml-auto">
                {files.filter((f) => f.status === 'done').length} / {files.length} done
              </span>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
