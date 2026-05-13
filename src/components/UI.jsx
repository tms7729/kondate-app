import { useState, useEffect, useCallback } from 'react'

// ── Toast ──────────────────────────────────────────────────
let _showToast = null
export function registerToast(fn) { _showToast = fn }
export function showToast(msg) { _showToast?.(msg) }

export function Toast() {
  const [msg, setMsg] = useState('')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    registerToast((m) => {
      setMsg(m)
      setVisible(true)
      setTimeout(() => setVisible(false), 2200)
    })
  }, [])

  return <div className={`toast ${visible ? 'show' : ''}`}>{msg}</div>
}

// ── Bottom Sheet ───────────────────────────────────────────
export function Sheet({ open, onClose, title, rightAction, children, footer }) {
  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  return (
    <div className={`overlay ${open ? 'open' : ''}`}>
      <div className="backdrop" onClick={onClose} />
      <div className="sheet">
        <div className="sheet-handle" />
        <div className="sheet-head">
          <span className="sheet-close" onClick={onClose}>閉じる</span>
          <span className="sheet-title">{title}</span>
          {rightAction
            ? <span className="sheet-save" onClick={rightAction.onClick}>{rightAction.label}</span>
            : <span style={{width:40}} />}
        </div>
        <div className="sheet-body">{children}</div>
        {footer}
      </div>
    </div>
  )
}

// ── Confirm Actions ───────────────────────────────────────
export function ConfirmActions({ onCancel, onOk, okLabel = 'この内容でコピー' }) {
  return (
    <div className="confirm-actions">
      <button className="btn-cancel" onClick={onCancel}>キャンセル</button>
      <button className="btn-primary" onClick={onOk}>{okLabel}</button>
    </div>
  )
}
