import { useState, useRef, useEffect } from 'react'
import { useStore } from '../store.js'
import { CATEGORIES, UNITS, uuid } from '../constants.js'
import { IconSearch, IconPlus, IconChevR } from './Icons.jsx'
import { Sheet, showToast } from './UI.jsx'

// ── Ingredient row in form ─────────────────────────────────
function IngRow({ ing, index, masters, onChange, onDelete }) {
  const [suggs, setSuggs] = useState([])
  const ref = useRef(null)

  function onNameChange(val) {
    onChange(index, 'name', val)
    if (val.length < 1) { setSuggs([]); return }
    const hits = masters.filter(m => m.canonicalName.includes(val)).slice(0, 6)
    setSuggs(hits)
  }

  function applySugg(master) {
    onChange(index, 'name', master.canonicalName)
    onChange(index, 'masterId', master.id)
    onChange(index, 'unit', master.defaultUnit)
    onChange(index, 'category', master.category)
    setSuggs([])
  }

  return (
    <div style={{marginBottom:8, position:'relative'}}>
      <div className="ing-row">
        <div className="ing-name-wrap" ref={ref}>
          <input
            value={ing.name}
            onChange={e => onNameChange(e.target.value)}
            onBlur={() => setTimeout(() => setSuggs([]), 200)}
            placeholder="材料名"
          />
          {suggs.length > 0 && (
            <div className="suggestions">
              {suggs.map(m => (
                <div key={m.id} className="sugg-item" onMouseDown={() => applySugg(m)}>
                  {m.canonicalName}
                  <span style={{color:'var(--c-text-3)',fontSize:10,marginLeft:6}}>
                    {m.defaultUnit}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
        <input
          type="number" min="0" step="any"
          value={ing.amount ?? ''}
          onChange={e => onChange(index, 'amount', e.target.value ? Number(e.target.value) : null)}
          placeholder="量"
        />
        <select value={ing.unit} onChange={e => onChange(index, 'unit', e.target.value)}>
          {UNITS.map(u => <option key={u}>{u}</option>)}
        </select>
        <select value={ing.category} onChange={e => onChange(index, 'category', e.target.value)}>
          {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <button className="del-btn" onClick={() => onDelete(index)}>×</button>
      </div>
    </div>
  )
}

// ── Recipe Form Sheet ──────────────────────────────────────
function RecipeForm({ open, onClose, editId }) {
  const { recipes, addRecipe, updateRecipe, masters } = useStore()
  const recipe = editId ? recipes.find(r => r.id === editId) : null

  const [name, setName]   = useState('')
  const [url, setUrl]     = useState('')
  const [memo, setMemo]   = useState('')
  const [ings, setIngs]   = useState([])

  useEffect(() => {
    if (!open) return
    setName(recipe?.name || '')
    setUrl(recipe?.url || '')
    setMemo(recipe?.memo || '')
    setIngs(recipe?.ingredients?.map(i => ({...i})) || [newIng()])
  }, [open, editId])

  function newIng() {
    return { id: uuid(), masterId: null, name: '', amount: null, unit: 'g', category: 'vegetable' }
  }

  function changeIng(i, field, val) {
    setIngs(prev => prev.map((ing, idx) => idx === i ? { ...ing, [field]: val } : ing))
  }

  function save() {
    if (!name.trim()) { showToast('レシピ名を入力してください'); return }
    const validIngs = ings.filter(i => i.name.trim())
    const now = new Date().toISOString()
    if (editId) {
      updateRecipe(editId, { name: name.trim(), url: url.trim(), memo: memo.trim(), ingredients: validIngs })
      showToast('レシピを更新しました')
    } else {
      addRecipe({ id: uuid(), name: name.trim(), url: url.trim(), memo: memo.trim(), ingredients: validIngs, isDeleted: false, createdAt: now, updatedAt: now })
      showToast('レシピを追加しました')
    }
    onClose()
  }

  return (
    <Sheet
      open={open} onClose={onClose}
      title={editId ? 'レシピを編集' : '新しいレシピ'}
      rightAction={{ label: '保存', onClick: save }}
    >
      <div style={{height:12}} />
      <div className="form-group">
        <label className="form-label">レシピ名 <span className="required">*</span></label>
        <input className="form-input" value={name} onChange={e => setName(e.target.value)} placeholder="例：豚の生姜焼き" />
      </div>

      <div className="ing-section">
        <div className="ing-section-head">
          <span className="ing-section-title">材料</span>
          <button className="add-ing-btn" onClick={() => setIngs(p => [...p, newIng()])}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            材料を追加
          </button>
        </div>
        <div className="ing-cols"><span>材料名</span><span>分量</span><span>単位</span><span>カテゴリ</span><span /></div>
        {ings.map((ing, i) => (
          <IngRow key={ing.id} ing={ing} index={i} masters={masters}
            onChange={changeIng} onDelete={i => setIngs(p => p.filter((_,idx) => idx !== i))} />
        ))}
        <div className="hint">材料名を入力すると候補が表示されます</div>
      </div>

      <div style={{height:12}} />
      <div className="form-group">
        <label className="form-label">参照URL（任意）</label>
        <input className="form-input" type="url" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://cookpad.com/…" />
      </div>
      <div className="form-group">
        <label className="form-label">メモ（任意）</label>
        <textarea className="form-textarea" value={memo} onChange={e => setMemo(e.target.value)} placeholder="コツ・アレンジなど" />
      </div>
      <div style={{height:32}} />
    </Sheet>
  )
}

// ── Recipe Detail Sheet ────────────────────────────────────
function RecipeDetail({ open, onClose, recipeId, onEdit }) {
  const { recipes, deleteRecipe } = useStore()
  const recipe = recipes.find(r => r.id === recipeId)
  if (!recipe) return null

  function del() {
    if (!confirm(`「${recipe.name}」を削除しますか？`)) return
    deleteRecipe(recipeId)
    onClose()
    showToast('レシピを削除しました')
  }

  return (
    <Sheet open={open} onClose={onClose} title=" " rightAction={{ label: '編集', onClick: () => { onClose(); setTimeout(onEdit, 300) } }}>
      <div className="detail-name">{recipe.name}</div>
      {recipe.ingredients.length > 0 && (
        <>
          <div className="detail-sec-label">材料</div>
          {recipe.ingredients.map(ing => (
            <div key={ing.id} className="detail-ing-row">
              <span className="detail-ing-name">{ing.name}</span>
              <span className="detail-ing-amt">{ing.unit === '適量' ? '適量' : `${ing.amount ?? ''} ${ing.unit}`}</span>
            </div>
          ))}
        </>
      )}
      {recipe.url && (
        <>
          <div className="detail-sec-label">参照URL</div>
          <div className="detail-url" onClick={() => window.open(recipe.url,'_blank')}>{recipe.url}</div>
        </>
      )}
      {recipe.memo && (
        <>
          <div className="detail-sec-label">メモ</div>
          <div className="detail-memo">{recipe.memo}</div>
        </>
      )}
      <div className="detail-actions">
        <button className="btn-danger" onClick={del}>削除</button>
        <button className="btn-primary" onClick={onClose}>閉じる</button>
      </div>
    </Sheet>
  )
}

// ── Recipe Screen ──────────────────────────────────────────
export default function RecipeScreen() {
  const { recipes } = useStore()
  const [q, setQ]                 = useState('')
  const [detailId, setDetailId]   = useState(null)
  const [formOpen, setFormOpen]   = useState(false)
  const [editId, setEditId]       = useState(null)

  const active   = recipes.filter(r => !r.isDeleted)
  const filtered = active.filter(r => q === '' || r.name.includes(q))

  function openDetail(id) { setDetailId(id) }
  function openNew()      { setEditId(null); setFormOpen(true) }
  function openEdit()     { setEditId(detailId); setFormOpen(true) }

  return (
    <div className="screen">
      <div className="nav">
        <div>
          <div className="nav-title">レシピ</div>
          <div className="nav-sub">{active.length} recipes</div>
        </div>
        <div className="nav-actions">
          <div className="nav-btn" onClick={openNew}><IconPlus /></div>
        </div>
      </div>

      <div className="scroll">
        <div className="recipe-search">
          <div className="search-icon"><IconSearch /></div>
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="レシピを検索…" />
        </div>

        <div className="recipe-cards">
          {filtered.length === 0
            ? (
              <div className="empty-state">
                <div className="empty-state-title">{q ? 'レシピが見つかりません' : 'レシピがまだありません'}</div>
                <div className="empty-state-sub">右上の＋から追加しましょう</div>
              </div>
            )
            : filtered.map(recipe => (
              <div key={recipe.id} className="recipe-card" onClick={() => openDetail(recipe.id)}>
                <div className="recipe-card-info">
                  <div className="recipe-card-name">{recipe.name}</div>
                  <div className="recipe-card-sub">{recipe.ingredients.slice(0,4).map(i=>i.name).join('・')}</div>
                </div>
                <IconChevR />
              </div>
            ))
          }
        </div>
      </div>

      <button className="fab" onClick={openNew}><IconPlus /></button>

      <RecipeDetail
        open={!!detailId} recipeId={detailId}
        onClose={() => setDetailId(null)} onEdit={openEdit}
      />
      <RecipeForm open={formOpen} onClose={() => setFormOpen(false)} editId={editId} />
    </div>
  )
}
