import { Button } from '@/components/ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip';

interface TwitterShareButtonProps {
  css: string;
  transformTime: number;
}

function buildTweetUrl(css: string, transformTime: number): string {
  const lineCount = css.split('\n').length;
  const text =
    'Converted ' +
    lineCount +
    ' lines of CSS to RTL in ' +
    transformTime +
    'ms using #RTLCSS';
  const params = new URLSearchParams({ text, url: window.location.href });
  return 'https://twitter.com/intent/tweet?' + params.toString();
}

export function TwitterShareButton({ css, transformTime }: TwitterShareButtonProps) {
  const handleClick = () => {
    const url = buildTweetUrl(css, transformTime);
    window.open(url, '_blank');
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1.5" onClick={handleClick}>
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          Share
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        <p>Share on X/Twitter</p>
      </TooltipContent>
    </Tooltip>
  );
}
