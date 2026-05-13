import { useState, useEffect } from 'react'
import { useStore } from '../store.js'
import { WEEKDAYS } from '../constants.js'
import { Sheet } from './UI.jsx'
import { showToast } from './UI.jsx'

export default function DaySheet({ open, onClose, dayIndex, monday, weekMenuLabel }) {
  const { recipes, setDayEntry, weekMenus } = useStore()
  const [q, setQ] = useState('')

  useEffect(() => { if (open) setQ('') }, [open])

  if (dayIndex === null || !monday) return null

  const wm = weekMenus.find(w => w.weekLabel === weekMenuLabel)
  const entry = wm?.entries[dayIndex]
  const d = new Date(monday); d.setDate(d.getDate() + dayIndex)
  const title = `${WEEKDAYS[dayIndex]}曜日 — ${d.getMonth()+1}/${d.getDate()}`

  const active = recipes.filter(r => !r.isDeleted && (q === '' || r.name.includes(q)))

  function select(recipeId, note) {
    setDayEntry(weekMenuLabel, dayIndex, recipeId, note)
    onClose()
  }

  return (
    <Sheet open={open} onClose={onClose} title={title}>
      <div className="search-in-sheet">
        <div className="search-icon" style={{left:32,top:'50%',transform:'translateY(-50%)',position:'absolute',pointerEvents:'none'}}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--c-text-3)" strokeWidth="1.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </div>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="レシピを検索…" autoFocus={false} />
      </div>

      {/* Off option */}
      <div className="off-option" onClick={() => select(null, '外食 / お休み')}>
        <span style={{fontSize:13,color:'var(--c-text-3)',fontStyle:'italic'}}>外食 / お休み</span>
      </div>

      {/* Clear */}
      {(entry?.recipeId || entry?.note) && (
        <div className="off-option" onClick={() => select(null, null)}>
          <span style={{fontSize:13,color:'var(--c-text-3)'}}>クリア（未設定に戻す）</span>
        </div>
      )}

      {/* Recipe list */}
      {active.length === 0
        ? <div style={{padding:'24px 20px',textAlign:'center',color:'var(--c-text-3)',fontSize:12}}>見つかりません</div>
        : active.map(recipe => {
            const isSelected = entry?.recipeId === recipe.id
            const sub = recipe.ingredients.slice(0,3).map(i=>i.name).join('・')
            return (
              <div key={recipe.id} className="recipe-option" onClick={() => select(recipe.id, null)}>
                <div className="recipe-option-info">
                  <div className="recipe-option-name">{recipe.name}</div>
                  {sub && <div className="recipe-option-sub">{sub}</div>}
                </div>
                {isSelected && (
                  <div className="option-check">
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round"><polyline points="1 4 4 7 9 1"/></svg>
                  </div>
                )}
              </div>
            )
          })
      }

      {/* New recipe */}
      <div className="off-option" onClick={() => { onClose(); showToast('レシピタブから追加できます') }}>
        <span style={{fontSize:12,color:'var(--c-accent)',fontWeight:500}}>＋ 新しいレシピを作る →レシピタブへ</span>
      </div>
    </Sheet>
  )
}
