import { Lock } from 'lucide-react';
import { ACHIEVEMENTS } from '@/core/achievements';
import { useStore } from '@/core/store';
import { Card, PageHeader, ProgressBar, cx } from '@/components/ui';

export default function Achievements() {
  const state = useStore();
  const unlocked = state.achievements;
  const count = ACHIEVEMENTS.filter((a) => unlocked[a.id]).length;
  const sorted = [...ACHIEVEMENTS].sort((a, b) => Number(!!unlocked[b.id]) - Number(!!unlocked[a.id]));

  return (
    <div className="space-y-6">
      <PageHeader title="Достижения" subtitle={`Открыто ${count} из ${ACHIEVEMENTS.length}. Каждое достижение проверяется по реальному прогрессу; названия — по-венгерски.`} />
      <ProgressBar value={count / ACHIEVEMENTS.length} />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {sorted.map((a) => {
          const at = unlocked[a.id];
          const p = !at && a.progress ? a.progress(state) : null;
          return (
            <Card key={a.id} className={cx('flex gap-3', !at && 'opacity-80')}>
              <div className={cx('flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-3xl', at ? 'bg-amber-100 dark:bg-amber-900/40' : 'bg-slate-100 grayscale dark:bg-slate-800')}>
                {at ? a.icon : <Lock size={22} className="text-slate-400" />}
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <div className="font-semibold" lang="hu">
                  {a.hu}
                </div>
                <div className="text-xs text-slate-500">«{a.ru}»</div>
                <p className="text-sm">{a.description}</p>
                {at ? (
                  <p className="text-xs text-emerald-600">Получено {new Date(at).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                ) : (
                  p && (
                    <div className="space-y-1 pt-1">
                      <ProgressBar value={p.value / p.target} className="h-1.5" />
                      <p className="text-xs tabular-nums text-slate-500">
                        {p.value} / {p.target}
                      </p>
                    </div>
                  )
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
