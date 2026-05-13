import { useState, useRef } from 'react'
import { useStore, weekDisplayLabel } from '../store.js'
import { CATEGORIES, CAT_ORDER } from '../constants.js'
import { IconShare } from './Icons.jsx'
import { showToast } from './UI.jsx'

function buildShoppingItems(wm, recipes, masters) {
  const allIngs = []
  wm.entries.forEach(entry => {
    if (!entry.recipeId) return
    const recipe = recipes.find(r => r.id === entry.recipeId)
    if (!recipe || recipe.isDeleted) return
    recipe.ingredients.forEach(ing => allIngs.push(ing))
  })

  const foodMap = {}
  const seasonMap = {}

  allIngs.forEach(ing => {
    const master = ing.masterId ? masters.find(m => m.id === ing.masterId) : null
    const isStaple = master?.isStaple || false

    if (ing.category === 'seasoning') {
      if (!seasonMap[ing.name]) seasonMap[ing.name] = { name: ing.name, category: 'seasoning', isStaple }
      if (isStaple) seasonMap[ing.name].isStaple = true
    } else {
      const key = ing.unit === '適量' || ing.amount === null
        ? `${ing.name}__適量`
        : ing.masterId ? `${ing.masterId}__${ing.unit}` : `${ing.name}__${ing.unit}`

      if (!foodMap[key]) {
        foodMap[key] = { name: ing.name, amount: ing.unit === '適量' ? null : 0, unit: ing.unit, category: ing.category, isStaple: false }
      }
      if (ing.unit !== '適量' && ing.amount !== null) foodMap[key].amount += Number(ing.amount) || 0
    }
  })

  return [
    ...Object.entries(foodMap).map(([key, f]) => ({ ...f, isSeasoning: false, key: `food__${key}` })),
    ...Object.values(seasonMap).map(s => ({ ...s, amount: null, unit: null, isSeasoning: true, key: `season__${s.name}` })),
  ].sort((a, b) => {
    const oa = CAT_ORDER.indexOf(a.category), ob = CAT_ORDER.indexOf(b.category)
    if (oa !== ob) return oa - ob
    if (a.isStaple !== b.isStaple) return a.isStaple ? 1 : -1
    return a.name.localeCompare(b.name, 'ja')
  })
}

export default function ShopScreen() {
  const { weekMenus, recipes, masters, weekOffset, getOrCreateWeekMenu, currentMonday, toggleCheck, setMasterStaple } = useStore()
  const monday = currentMonday()
  const wm = getOrCreateWeekMenu(monday)
  const items = buildShoppingItems(wm, recipes, masters)

  // Context menu
  const [ctx, setCtx] = useState(null) // { x, y, key, name, isStaple }
  const longRef = useRef(null)

  function startLong(e, item) {
    const touch = e.touches?.[0]
    longRef.current = setTimeout(() => {
      const x = touch ? touch.clientX : e.clientX
      const y = touch ? touch.clientY : e.clientY
      setCtx({ x: Math.min(x, window.innerWidth-190), y: Math.min(y, window.innerHeight-80), key: item.key, name: item.name, isStaple: item.isStaple })
    }, 600)
  }
  function endLong() { clearTimeout(longRef.current) }

  function doShare() {
    let text = `【${weekDisplayLabel(monday)} の買い物リスト】\n`
    let lastCat = null
    items.filter(i => !i.isStaple).forEach(item => {
      if (item.category !== lastCat) {
        text += `\n■ ${CATEGORIES.find(c=>c.id===item.category)?.label}\n`
        lastCat = item.category
      }
      const amt = item.isSeasoning ? '' : item.unit === '適量' ? '　適量' : `　${item.amount} ${item.unit}`
      text += `□ ${item.name}${amt}\n`
    })
    if (navigator.share) navigator.share({ text }).catch(() => copyText(text))
    else copyText(text)
  }
  function copyText(t) {
    navigator.clipboard.writeText(t).then(() => showToast('クリップボードにコピーしました'))
  }

  // Group by category
  const groups = {}
  items.forEach(item => {
    if (!groups[item.category]) groups[item.category] = []
    groups[item.category].push(item)
  })

  return (
    <div className="screen">
      <div className="nav">
        <div>
          <div className="nav-title">買い物</div>
          <div className="nav-sub">{weekDisplayLabel(monday)}</div>
        </div>
        <div className="nav-actions">
          <div className="nav-btn" onClick={doShare}><IconShare /></div>
        </div>
      </div>

      <div className="scroll">
        {items.length === 0 ? (
          <div className="empty-state" style={{paddingTop:48}}>
            <div className="empty-state-icon">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
            </div>
            <div className="empty-state-title">買い物リストがありません</div>
            <div className="empty-state-sub">献立タブでレシピを設定すると<br />ここに自動で表示されます</div>
          </div>
        ) : (
          CAT_ORDER.map(catId => {
            const group = groups[catId]
            if (!group) return null
            const label = CATEGORIES.find(c=>c.id===catId)?.label || catId
            return (
              <div key={catId} className="cat-section">
                <div className="cat-head">{label}</div>
                {group.map(item => {
                  const check = wm.shoppingChecks.find(c => c.key === item.key)
                  const isChecked = check?.checked || false
                  const amt = item.isSeasoning ? '—' : item.unit === '適量' ? '適量' : `${item.amount} ${item.unit}`
                  return (
                    <div
                      key={item.key}
                      className={`shop-item ${isChecked?'checked':''} ${item.isStaple?'staple':''}`}
                      onClick={() => !item.isStaple && toggleCheck(wm.weekLabel, item.key)}
                      onTouchStart={e => startLong(e, item)}
                      onTouchEnd={endLong}
                      onTouchMove={endLong}
                      onContextMenu={e => { e.preventDefault(); startLong(e, item); setTimeout(endLong, 0) }}
                    >
                      <div className={`shop-cb ${item.isStaple?'ghost':isChecked?'done':''}`}>
                        {isChecked && !item.isStaple && (
                          <svg width="10" height="8" viewBox="0 0 10 8" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round"><polyline points="1 4 4 7 9 1"/></svg>
                        )}
                      </div>
                      <span className="shop-name">{item.name}</span>
                      <span className="shop-amt">{amt}</span>
                      {item.isStaple && <span className="staple-badge">常備</span>}
                    </div>
                  )
                })}
              </div>
            )
          })
        )}
      </div>

      {/* Context Menu */}
      {ctx && (
        <>
          <div style={{position:'fixed',inset:0,zIndex:299}} onClick={() => setCtx(null)} />
          <div className="ctx-menu open" style={{left:ctx.x, top:ctx.y}}>
            <div
              className={`ctx-menu-item ${ctx.isStaple?'danger':''}`}
              onClick={() => { setMasterStaple(ctx.name, !ctx.isStaple); showToast(ctx.isStaple?'常備品を解除しました':'常備品に設定しました'); setCtx(null) }}
            >
              {ctx.isStaple ? '常備品を解除する' : '常備品に設定する'}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
