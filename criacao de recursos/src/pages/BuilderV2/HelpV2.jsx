import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { BLOCK_EXAMPLES } from '../Builder/blockExamples';
import SchemaField from '../Builder/SchemaField';
import { FormatButtons, FormatContext } from './fields';
import { BLOCK_EDITORS, OPTION_KEYS, RICH_TYPES } from './blocks';
import { HELP_V2, TOOLBAR_GUIDE } from './tutorialTexts';

// Tutorial "?" do Editor Estrutural V2: um exemplo que se edita do mesmo jeito que na página
// (clicando no componente), o passo a passo do V2 e o que é cada ícone da barra azul.

const BLUE = '#0a84ff';
const clone = (obj) => JSON.parse(JSON.stringify(obj));
// o que acontece dentro do tutorial não chega à página/lista atrás dele (seleção, arrastar...)
const stop = (e) => e.stopPropagation();

function Num({ n }) {
  return (
    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white" style={{ background: BLUE }}>
      {n}
    </span>
  );
}

function Card({ title, tone = 'plain', children }) {
  const tones = {
    plain: 'border-gray-200 bg-white',
    tip: 'border-amber-200 bg-amber-50 text-amber-950',
  };
  return (
    <div className={`rounded-xl border p-4 ${tones[tone]}`}>
      <h3 className="mb-2.5 text-sm font-bold">{title}</h3>
      {children}
    </div>
  );
}

// O exemplo, desenhado pelo mesmo editor da página (com barra de formatação e opções ⚙).
function Demo({ definition }) {
  const { type } = definition;
  const example = BLOCK_EXAMPLES[type];
  const Editor = BLOCK_EDITORS[type];
  const [block, setBlock] = useState(() => (example ? clone(example.sample) : null));
  const [formatter, setFormatter] = useState(null);
  if (!block || !Editor) return null;
  const rich = RICH_TYPES.has(type);
  const optionKeys = OPTION_KEYS[type] || [];
  const fields = (definition.fields || []).filter((f) => optionKeys.includes(f.key));

  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-gray-200 bg-[#ececec] p-3 sm:p-4">
        <div className="relative rounded-lg bg-white px-4 pb-4 pt-10 font-[Inter] text-ink shadow-sm sm:px-6" style={{ fontSize: 16 }}>
          {/* uma barra igual à da página, com o que funciona aqui no exemplo */}
          <div
            className="absolute left-4 top-2 flex h-7 select-none items-center overflow-hidden rounded-md text-xs font-semibold text-white shadow-md sm:left-6"
            style={{ background: BLUE, outline: `1px solid ${BLUE}` }}
            aria-label="Barra do componente (exemplo)"
          >
            {rich && (
              <>
                <FormatButtons apply={formatter} />
                <span aria-hidden className="mr-1 h-full border-l border-black/10" />
              </>
            )}
            <span className="px-2">⠿ ↑ ↓ ⧉ {optionKeys.length > 0 ? '⚙ ' : ''}? 🗑</span>
          </div>
          <div style={{ outline: `2px solid ${BLUE}`, outlineOffset: 2 }}>
            <FormatContext.Provider value={setFormatter}>
              <Editor block={block} selected onChange={setBlock} />
            </FormatContext.Provider>
          </div>
        </div>
      </div>

      {fields.length > 0 && (
        <div className="rounded-xl border border-gray-200 bg-white p-4">
          <p className="mb-3 text-xs font-bold uppercase tracking-wide text-gray-500">⚙ O que fica na engrenagem</p>
          <div className="space-y-3">
            {fields.map((field) => (
              <SchemaField
                key={field.key}
                field={field}
                value={block[field.key]}
                onChange={(v) => setBlock((b) => ({ ...b, [field.key]: v }))}
                siblingValues={block}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function HelpModalV2({ definition, onClose }) {
  const help = HELP_V2[definition.type];
  const hasDemo = !!(BLOCK_EXAMPLES[definition.type] && BLOCK_EDITORS[definition.type]);
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      const t = e.target;
      // Esc dentro de um texto só termina a edição dele
      if (t?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t?.tagName)) return;
      onClose();
    };
    document.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3 font-[Inter] sm:p-6"
      onMouseDown={(e) => { stop(e); if (e.target === e.currentTarget) onClose(); }}
      onClick={stop}
      onDragStart={stop}
      onFocus={stop}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="help-v2-title"
        className="max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-2xl bg-[#f7f7fb] text-ink shadow-2xl"
      >
        <div className="sticky top-0 z-40 flex items-start justify-between gap-3 border-b border-gray-200 bg-white px-5 py-4">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-widest" style={{ color: BLUE }}>Tutorial · Editor Estrutural</p>
            <h2 id="help-v2-title" className="mt-0.5 flex items-center gap-2 text-lg font-bold text-gray-900">
              <span className="text-xl">{definition.icon}</span>
              {definition.label}
            </h2>
            <p className="mt-0.5 text-sm text-gray-600">{help?.what || definition.description}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar ajuda"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-red-600 hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-red-300"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              <path d="M2 2l10 10M12 2L2 12" />
            </svg>
          </button>
        </div>

        <div className="space-y-5 p-5">
          {help?.when && (
            <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-950">
              <span className="text-lg leading-none" aria-hidden>💡</span>
              <p><strong>Quando usar:</strong> {help.when}</p>
            </div>
          )}

          <div className={`grid grid-cols-1 items-start gap-5 ${hasDemo ? 'lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]' : ''}`}>
            {hasDemo && (
              <div>
                <div className="mb-2 flex flex-wrap items-baseline gap-x-3">
                  <h3 className="text-sm font-bold text-gray-900">Experimente aqui</h3>
                  <span className="text-xs text-gray-500">É igual à página: clique no texto e escreva. Nada disso vai para a sua aula.</span>
                </div>
                <Demo definition={definition} />
              </div>
            )}

            <div className="space-y-4">
              {help?.steps?.length > 0 && (
                <Card title="Passo a passo">
                  <ol className="space-y-2.5">
                    {help.steps.map((s, i) => (
                      <li key={i} className="flex gap-2.5 text-sm text-gray-700">
                        <Num n={i + 1} />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ol>
                </Card>
              )}
              {help?.tips?.length > 0 && (
                <Card title="Dicas" tone="tip">
                  <ul className="space-y-2">
                    {help.tips.map((t, i) => (
                      <li key={i} className="flex gap-2 text-sm">
                        <span aria-hidden>👉</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <Card title="Como colocar na aula">
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Clique no nome do componente na lista da esquerda: ele entra abaixo do que estiver selecionado.</li>
                <li>• Ou arraste da lista e solte no ponto da página onde ele deve ficar.</li>
                <li>• Ou passe o mouse num componente da página e clique no <b style={{ color: BLUE }}>+</b> da borda de baixo.</li>
              </ul>
            </Card>
            <Card title="A barra azul do componente">
              <p className="mb-2 text-xs text-gray-500">Aparece em cima do componente ao clicar nele.</p>
              <ul className="space-y-1.5 text-sm text-gray-700">
                {RICH_TYPES.has(definition.type) && (
                  <li className="flex items-start gap-2.5">
                    <span className="flex h-6 min-w-[3.5rem] shrink-0 items-center justify-center rounded border border-gray-200 bg-white px-1.5 text-xs font-bold text-ink">B I ☰</span>
                    <span>Negrito, itálico e lista no texto em que você está escrevendo.</span>
                  </li>
                )}
                {TOOLBAR_GUIDE.map((item) => (
                  <li key={item.icon} className="flex items-start gap-2.5">
                    <span className="flex h-6 min-w-[3.5rem] shrink-0 items-center justify-center rounded px-1.5 text-xs font-bold text-white" style={{ background: BLUE }}>{item.icon}</span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

// Botão "?" que abre o tutorial do componente.
export default function HelpButtonV2({ definition, className = '' }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
        title={`Como usar: ${definition.label}`}
        aria-label={`Ajuda sobre o bloco ${definition.label}`}
        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gray-300 text-base font-bold text-gray-500 transition-colors hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 ${className}`}
      >
        ?
      </button>
      {open && <HelpModalV2 definition={definition} onClose={() => setOpen(false)} />}
    </>
  );
}
