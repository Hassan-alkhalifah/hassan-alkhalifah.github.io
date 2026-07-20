import { useTranslation } from 'react-i18next';
import { useSceneStore, type TierMode } from '../../store/useSceneStore';

const MODES: TierMode[] = ['auto', 'high', 'medium', 'low', 'static'];

/**
 * Footer control that overrides the auto-detected quality tier. "Auto" hands
 * control back to detection + the FPS monitor; any explicit choice pins it.
 */
export function QualityToggle() {
  const { t } = useTranslation();
  const tierMode = useSceneStore((s) => s.tierMode);
  const setTierMode = useSceneStore((s) => s.setTierMode);

  return (
    <div className="inline-flex flex-wrap items-center gap-2">
      <span className="text-xs uppercase tracking-[0.2em] text-muted">{t('quality.label')}</span>
      <div
        role="group"
        aria-label={t('quality.aria')}
        className="inline-flex rounded-full border border-stroke p-0.5"
      >
        {MODES.map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setTierMode(m)}
            aria-pressed={tierMode === m}
            className={`rounded-full px-2.5 py-1 text-xs transition-colors ${
              tierMode === m ? 'bg-elevated text-primary' : 'text-muted hover:text-primary'
            }`}
          >
            {t(`quality.${m}`)}
          </button>
        ))}
      </div>
    </div>
  );
}
