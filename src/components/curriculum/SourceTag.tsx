import { BookOpenCheck, CircleAlert, Sparkles } from 'lucide-react';
import { sourceLabel, type ContentSource } from '../../content/curriculum';
import { Badge } from '../ui/primitives';

/** Shows whether content is from the workbook or written by the app. */
export function SourceTag({ source, detail }: { source: ContentSource; detail?: string }) {
  if (source.type === 'workbook') {
    return (
      <Badge tone="teal" className="max-w-full">
        <BookOpenCheck className="h-3 w-3 shrink-0" />
        <span className="truncate" title={detail ?? sourceLabel(source)}>
          Workbook{source.pages?.length ? ` p. ${source.pages.join('–')}` : ''}
        </span>
      </Badge>
    );
  }
  return (
    <Badge tone="neutral" className="max-w-full">
      <Sparkles className="h-3 w-3 shrink-0" />
      <span title={detail ?? source.note ?? 'Written for the app'}>Generated</span>
    </Badge>
  );
}

export function ReviewFlag({ note }: { note: string }) {
  return (
    <Badge tone="warn" className="max-w-full">
      <CircleAlert className="h-3 w-3 shrink-0" />
      <span className="truncate" title={note}>
        Needs review
      </span>
    </Badge>
  );
}
