import { useNavigate, useParams } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { useAiConfigured } from '@/ai/config';
import { AiSettingsForm } from '@/components/AiSettingsForm';
import { Card, PageHeader, Segmented } from '@/components/ui';
import { TutorChat } from './TutorChat';
import { Scenarios } from './Scenarios';
import { WritingCheck } from './WritingCheck';

type Tab = 'chat' | 'scenarios' | 'writing';

export default function Tutor() {
  const { tab = 'chat' } = useParams();
  const navigate = useNavigate();
  const configured = useAiConfigured();
  const current: Tab = tab === 'scenarios' || tab === 'writing' ? tab : 'chat';

  return (
    <div className="space-y-6">
      <PageHeader
        title="ИИ-преподаватель"
        subtitle="Объяснения на русском, разбор ошибок, ролевые диалоги и проверка письменных работ — на базе Claude."
        actions={
          configured && (
            <Segmented
              value={current}
              onChange={(t) => navigate(t === 'chat' ? '/tutor' : `/tutor/${t}`)}
              options={[
                { value: 'chat', label: 'Вопросы' },
                { value: 'scenarios', label: 'Диалоги' },
                { value: 'writing', label: 'Письмо' },
              ]}
            />
          )
        }
      />
      {!configured ? (
        <Card className="space-y-4">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-1 shrink-0 text-violet-500" />
            <div>
              <h2 className="text-lg font-semibold">Подключите ИИ-преподавателя</h2>
              <p className="text-sm text-slate-500">
                ИИ-функции работают через Claude (Anthropic API). Без ключа они недоступны — мы не показываем имитацию ответов. Остальное приложение работает без ИИ.
              </p>
            </div>
          </div>
          <AiSettingsForm />
        </Card>
      ) : current === 'chat' ? (
        <TutorChat />
      ) : current === 'scenarios' ? (
        <Scenarios />
      ) : (
        <WritingCheck />
      )}
    </div>
  );
}
