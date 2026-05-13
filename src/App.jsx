import { useState } from 'react'
import MenuScreen  from './components/MenuScreen.jsx'
import RecipeScreen from './components/RecipeScreen.jsx'
import ShopScreen  from './components/ShopScreen.jsx'
import { IconCalendar, IconBook, IconBag } from './components/Icons.jsx'
import { Toast } from './components/UI.jsx'

const TABS = [
  { id: 'menu',   label: '献立',   Icon: IconCalendar },
  { id: 'recipe', label: 'レシピ', Icon: IconBook },
  { id: 'shop',   label: '買い物', Icon: IconBag },
]

export default function App() {
  const [tab, setTab] = useState('menu')

  return (
    <div className="app">
      {tab === 'menu'   && <MenuScreen />}
      {tab === 'recipe' && <RecipeScreen />}
      {tab === 'shop'   && <ShopScreen />}

      <div className="tab-bar">
        {TABS.map(({ id, label, Icon }) => (
          <div key={id} className={`tab-item ${tab === id ? 'active' : ''}`} onClick={() => setTab(id)}>
            <Icon />
            <span className="tab-label">{label}</span>
            <div className="tab-dot" />
          </div>
        ))}
      </div>

      <Toast />
    </div>
  )
}
