import { ReactNode } from 'react'

export interface InsightItem {
  label: string
  value: string
  detail?: string
  tone?: 'default' | 'accent' | 'warning'
}

export function TripInsightStrip({ items }: { items: InsightItem[] }) {
  return <div className="source-insight-strip" aria-label="旅行快速摘要">
    {items.map((item) => <div className={`source-insight source-insight-${item.tone || 'default'}`} key={item.label}>
      <span>{item.label}</span><strong>{item.value}</strong>{item.detail ? <small>{item.detail}</small> : null}
    </div>)}
  </div>
}

export function SourceCategoryTabs<T extends string>({
  value,
  options,
  onChange,
}: {
  value: T
  options: Array<{ value: T; label: string; icon?: ReactNode }>
  onChange: (value: T) => void
}) {
  return <div className="source-category-tabs" role="tablist" aria-label="內容分類">
    {options.map((option) => <button
      key={option.value}
      type="button"
      role="tab"
      aria-selected={value === option.value}
      className={value === option.value ? 'is-active' : ''}
      onClick={() => onChange(option.value)}
    >{option.icon}<span>{option.label}</span></button>)}
  </div>
}

export function SourcePhraseCard({
  title,
  japanese,
  reading,
  note,
  onCopy,
  onSpeak,
}: {
  title: string
  japanese: string
  reading: string
  note?: string
  onCopy: () => void
  onSpeak: () => void
}) {
  return <article className="source-phrase-card">
    <div className="source-phrase-heading"><span className="source-phrase-mark">あ</span><h3>{title}</h3></div>
    <p className="source-phrase-japanese">{japanese}</p>
    <p className="source-phrase-reading">{reading}</p>
    {note ? <p className="source-phrase-note">{note}</p> : null}
    <div className="source-action-row"><button type="button" onClick={onCopy}>複製日文</button><button type="button" className="secondary-button" onClick={onSpeak}>播放發音</button></div>
  </article>
}

export function SourceChecklistHeader({ percentage, completed, total, fallback }: { percentage: number; completed: number; total: number; fallback: boolean }) {
  return <div className="source-checklist-header">
    <div><span className="source-eyebrow">READY TO GO</span><h2>出發前確認</h2><p>{fallback ? '使用通用清單；專屬資料載入後會自動替換。' : '依這趟旅程的實際資料逐項確認。'}</p></div>
    <div className="source-progress-ring" style={{ '--progress': `${percentage * 3.6}deg` } as React.CSSProperties}><strong>{percentage}%</strong><span>{completed}/{total}</span></div>
  </div>
}

export function SourceNoteEditor({
  title,
  content,
  editing,
  onTitleChange,
  onContentChange,
  onSave,
  onCancel,
}: {
  title: string
  content: string
  editing: boolean
  onTitleChange: (value: string) => void
  onContentChange: (value: string) => void
  onSave: () => void
  onCancel: () => void
}) {
  return <form className="source-note-editor" onSubmit={(event) => { event.preventDefault(); onSave() }}>
    <div><span className="source-eyebrow">LOCAL NOTES</span><h3>{editing ? '編輯備忘' : '新增旅途備忘'}</h3></div>
    <input aria-label="備忘標題" value={title} onChange={(event) => onTitleChange(event.target.value)} placeholder="例如：住宿晚到通知" />
    <textarea aria-label="備忘內容" value={content} onChange={(event) => onContentChange(event.target.value)} placeholder="寫下現場才需要知道的資訊" />
    <div className="source-action-row"><button type="submit">{editing ? '更新備忘' : '儲存備忘'}</button>{editing ? <button type="button" className="secondary-button" onClick={onCancel}>取消</button> : null}</div>
  </form>
}
