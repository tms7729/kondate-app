import { useState } from 'react'
import { useStore, weekLabel, weekDisplayLabel } from '../store.js'
import { WEEKDAYS } from '../constants.js'
import { IconShare, IconChevL, IconChevR, IconPlus } from './Icons.jsx'
import { Sheet, ConfirmActions, showToast } from './UI.jsx'
import DaySheet from './DaySheet.jsx'

function todayIdx() {
  const d = new Date().getDay()
  return d === 0 ? 6 : d - 1
}

export default function MenuScreen() {
  const { weekOffset, setWeekOffset, getOrCreateWeekMenu, copyWeek, weekMenus, recipes } = useStore()
  const monday = useStore(s => s.currentMonday())
  const wm = getOrCreateWeekMenu(monday)
  const isCurrentWeek = weekOffset === 0

  const [daySheetOpen, setDaySheetOpen]     = useState(false)
  const [selectedDay, setSelectedDay]       = useState(null)
  const [copySheetOpen, setCopySheetOpen]   = useState(false)
  const [confirmOpen, setConfirmOpen]       = useState(false)
  const [copySource, setCopySource]         = useState(null)

  const today = isCurrentWeek ? todayIdx() : -1

  function openDay(i) { setSelectedDay(i); setDaySheetOpen(true) }

  function entryName(entry) {
    if (!entry) return null
    if (entry.note === '外食 / お休み') return '外食 / お休み'
    if (entry.recipeId) {
      const r = recipes.find(r => r.id === entry.recipeId)
      return r ? (r.isDeleted ? `（削除済み）${r.name}` : r.name) : null
    }
    return null
  }

  // Past weeks that have entries
  const pastWeeks = weekMenus
    .filter(w => {
      const curLabel = weekLabel(monday)
      return w.weekLabel !== curLabel && w.entries.some(e => e.recipeId || e.note)
    })
    .sort((a, b) => new Date(b.startDate) - new Date(a.startDate))
    .slice(0, 8)

  function selectCopySource(wm) {
    setCopySource(wm)
    setCopySheetOpen(false)
    setConfirmOpen(true)
  }

  function executeCopy() {
    const targetLabel = weekLabel(monday)
    copyWeek(copySource.weekLabel, targetLabel)
    setConfirmOpen(false)
    showToast('献立をコピーしました')
  }

  function shareMenu() {
    let text = `【${weekDisplayLabel(monday)} の夕食献立】\n\n`
    wm.entries.forEach((entry, i) => {
      const d = new Date(monday); d.setDate(d.getDate() + i)
      const name = entryName(entry) || '未設定'
      text += `${WEEKDAYS[i]}  ${d.getMonth()+1}/${d.getDate()}　${name}\n`
    })
    if (navigator.share) navigator.share({ text }).catch(() => copyText(text))
    else copyText(text)
  }

  function copyText(text) {
    navigator.clipboard.writeText(text).then(() => showToast('クリップボードにコピーしました'))
  }

  const heroEntry = wm.entries[today >= 0 ? today : 0]
  const heroName  = entryName(heroEntry)

  return (
    <div className="screen">
      <div className="nav">
        <div>
          <div className="nav-title">Kondate</div>
          <div className="nav-sub">{weekDisplayLabel(monday)}</div>
        </div>
        <div className="nav-actions">
          <div className="nav-btn" onClick={shareMenu}><IconShare /></div>
        </div>
      </div>

      <div className="scroll">
        {/* Week Nav */}
        <div className="week-nav">
          <div className="week-nav-btn" onClick={() => setWeekOffset(weekOffset - 1)}><IconChevL /></div>
          <span className="week-label-main">
            {isCurrentWeek ? '今週' : weekOffset < 0 ? `${Math.abs(weekOffset)}週前` : `${weekOffset}週後`}
          </span>
          <div className="week-nav-btn" onClick={() => setWeekOffset(weekOffset + 1)}><IconChevR /></div>
        </div>

        {/* Copy Strip */}
        <div className="copy-strip">
          <span className="copy-strip-text">過去の週から献立をコピー</span>
          <button className="copy-strip-btn" onClick={() => setCopySheetOpen(true)}>コピー元を選ぶ</button>
        </div>

        {/* Hero */}
        {isCurrentWeek && (
          <div className="hero" onClick={() => openDay(today)}>
            <div className="hero-meta">TODAY'S DINNER</div>
            <div className="hero-day">
              {(() => { const d = new Date(monday); d.setDate(d.getDate() + today); return `${WEEKDAYS[today]}曜日 · ${d.getMonth()+1}/${d.getDate()}` })()}
            </div>
            <div className={`hero-name ${!heroName ? 'empty' : ''}`}>
              {heroName || '未設定'}
            </div>
            <div className="hero-action">
              <IconPlus sm /> レシピを選ぶ
            </div>
          </div>
        )}

        {/* Day List */}
        <div className="day-list">
          {wm.entries.map((entry, i) => {
            if (isCurrentWeek && i === today) return null
            const d = new Date(monday); d.setDate(d.getDate() + i)
            const name = entryName(entry)
            const isOff = entry.note === '外食 / お休み'
            return (
              <div key={i} className="day-row" onClick={() => openDay(i)}>
                <span className={`day-col ${i === today ? 'today' : ''}`}>{WEEKDAYS[i]}</span>
                <span className="date-col">{d.getMonth()+1}/{d.getDate()}</span>
                <span className={`menu-col ${!name ? 'empty' : isOff ? 'off' : ''}`}>
                  {name || '未設定'}
                </span>
                <IconChevR />
              </div>
            )
          })}
        </div>
      </div>

      {/* Day Selector Sheet */}
      <DaySheet open={daySheetOpen} onClose={() => setDaySheetOpen(false)} dayIndex={selectedDay} monday={monday} weekMenuLabel={wm.weekLabel} />

      {/* Copy Source Sheet */}
      <Sheet open={copySheetOpen} onClose={() => setCopySheetOpen(false)} title="コピー元の週を選ぶ">
        {pastWeeks.length === 0
          ? <div className="empty-state"><div className="empty-state-title">過去の献立がまだありません</div></div>
          : pastWeeks.map(pw => {
              const mon = new Date(pw.startDate)
              const preview = pw.entries.filter(e=>e.recipeId||e.note).slice(0,2).map(e => {
                if (e.note) return e.note
                const r = recipes.find(r=>r.id===e.recipeId)
                return r?.name || ''
              }).join('・')
              const end = new Date(mon); end.setDate(end.getDate()+6)
              return (
                <div key={pw.weekLabel} className="week-option" onClick={() => selectCopySource(pw)}>
                  <div>
                    <div className="week-option-label">{mon.getMonth()+1}/{mon.getDate()} — {end.getMonth()+1}/{end.getDate()}</div>
                    {preview && <div className="week-option-sub">{preview}…</div>}
                  </div>
                  <IconChevR />
                </div>
              )
            })
        }
      </Sheet>

      {/* Copy Confirm Sheet */}
      {copySource && (
        <Sheet
          open={confirmOpen}
          onClose={() => setConfirmOpen(false)}
          title={(() => { const m = new Date(copySource.startDate); return `${m.getMonth()+1}/${m.getDate()}の週からコピー` })()}
          footer={<ConfirmActions onCancel={() => setConfirmOpen(false)} onOk={executeCopy} />}
        >
          <div style={{padding:'8px 20px 4px'}}><span style={{fontSize:11,color:'var(--c-text-3)'}}>今週の設定は上書きされます</span></div>
          {copySource.entries.map((entry, i) => {
            const mon = new Date(copySource.startDate)
            const d = new Date(mon); d.setDate(d.getDate() + i)
            const name = entryName(entry)
            const isOff = entry.note === '外食 / お休み'
            return (
              <div key={i} className="confirm-row">
                <span className="confirm-day">{WEEKDAYS[i]}</span>
                <span className="confirm-date">{d.getMonth()+1}/{d.getDate()}</span>
                <span className={`confirm-menu ${isOff?'off':!name?'empty':''}`}>{name||'（未設定）'}</span>
              </div>
            )
          })}
        </Sheet>
      )}
    </div>
  )
}
