import Link from 'next/link';
import { Clock } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { listRecentlyOpened } from '@/server/actions/recent';

export async function ContinueCard() {
  const rows = await listRecentlyOpened(5);
  if (rows.length === 0) return null;
  const t = await getTranslations('dashboard.continue');

  function timeAgo(d: Date) {
    // Server component: rendered once per request, so reading the clock during
    // render is stable and cannot cause a hydration mismatch.
    // eslint-disable-next-line react-hooks/purity
    const diff = Date.now() - d.getTime();
    const m = Math.round(diff / 60_000);
    if (m < 1) return t('justNow');
    if (m < 60) return t('minsAgo', { count: m });
    const h = Math.round(m / 60);
    if (h < 24) return t('hoursAgo', { count: h });
    const days = Math.round(h / 24);
    return t('daysAgo', { count: days });
  }

  return (
    <div className="bg-card rounded-2xl border p-4">
      <div className="flex items-center gap-2">
        <Clock className="text-primary size-4" />
        <h3 className="text-sm font-semibold">{t('title')}</h3>
      </div>
      <ul className="mt-3 grid gap-1.5">
        {rows.map((r) => (
          <li key={r.id}>
            <Link
              href={`/app/n/${r.id}`}
              className="hover:bg-accent flex items-center gap-2 rounded-md px-2 py-1.5 text-sm transition"
            >
              <span className="bg-muted text-muted-foreground grid size-6 shrink-0 place-items-center rounded-md text-xs">
                {r.icon ?? '📝'}
              </span>
              <span className="min-w-0 flex-1 truncate">{r.title || t('untitled')}</span>
              <time className="text-muted-foreground text-[11px]">{timeAgo(r.lastOpenedAt)}</time>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
