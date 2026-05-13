export const WEEKDAYS = ['月','火','水','木','金','土','日']
export const WEEKDAY_KEYS = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday']
export const UNITS = ['g','ml','個','本','枚','袋','パック','缶','大さじ','小さじ','合','適量']
export const CATEGORIES = [
  { id:'vegetable',    label:'野菜・きのこ' },
  { id:'meat_fish',    label:'肉・魚介' },
  { id:'dairy_egg',    label:'乳製品・卵' },
  { id:'grain_noodle', label:'穀物・麺類' },
  { id:'canned_dried', label:'缶詰・乾物' },
  { id:'seasoning',    label:'調味料' },
  { id:'other',        label:'その他' },
]
export const CAT_ORDER = CATEGORIES.map(c => c.id)

export const INITIAL_MASTERS = [
  {id:'m01',canonicalName:'玉ねぎ',defaultUnit:'個',category:'vegetable',isStaple:false},
  {id:'m02',canonicalName:'じゃがいも',defaultUnit:'g',category:'vegetable',isStaple:false},
  {id:'m03',canonicalName:'にんじん',defaultUnit:'本',category:'vegetable',isStaple:false},
  {id:'m04',canonicalName:'大根',defaultUnit:'本',category:'vegetable',isStaple:false},
  {id:'m05',canonicalName:'キャベツ',defaultUnit:'g',category:'vegetable',isStaple:false},
  {id:'m06',canonicalName:'ほうれん草',defaultUnit:'袋',category:'vegetable',isStaple:false},
  {id:'m07',canonicalName:'トマト',defaultUnit:'個',category:'vegetable',isStaple:false},
  {id:'m08',canonicalName:'なす',defaultUnit:'本',category:'vegetable',isStaple:false},
  {id:'m09',canonicalName:'ピーマン',defaultUnit:'個',category:'vegetable',isStaple:false},
  {id:'m10',canonicalName:'しめじ',defaultUnit:'袋',category:'vegetable',isStaple:false},
  {id:'m11',canonicalName:'えのき',defaultUnit:'袋',category:'vegetable',isStaple:false},
  {id:'m12',canonicalName:'ごぼう',defaultUnit:'本',category:'vegetable',isStaple:false},
  {id:'m13',canonicalName:'れんこん',defaultUnit:'g',category:'vegetable',isStaple:false},
  {id:'m14',canonicalName:'長ねぎ',defaultUnit:'本',category:'vegetable',isStaple:false},
  {id:'m15',canonicalName:'生姜',defaultUnit:'個',category:'vegetable',isStaple:false},
  {id:'m16',canonicalName:'にんにく',defaultUnit:'個',category:'vegetable',isStaple:false},
  {id:'m17',canonicalName:'もやし',defaultUnit:'袋',category:'vegetable',isStaple:false},
  {id:'m18',canonicalName:'ブロッコリー',defaultUnit:'個',category:'vegetable',isStaple:false},
  {id:'m19',canonicalName:'小松菜',defaultUnit:'袋',category:'vegetable',isStaple:false},
  {id:'m20',canonicalName:'白菜',defaultUnit:'g',category:'vegetable',isStaple:false},
  {id:'m21',canonicalName:'鶏もも肉',defaultUnit:'g',category:'meat_fish',isStaple:false},
  {id:'m22',canonicalName:'鶏むね肉',defaultUnit:'g',category:'meat_fish',isStaple:false},
  {id:'m23',canonicalName:'豚バラ肉',defaultUnit:'g',category:'meat_fish',isStaple:false},
  {id:'m24',canonicalName:'豚こま切れ肉',defaultUnit:'g',category:'meat_fish',isStaple:false},
  {id:'m25',canonicalName:'豚ロース肉',defaultUnit:'g',category:'meat_fish',isStaple:false},
  {id:'m26',canonicalName:'牛こま切れ肉',defaultUnit:'g',category:'meat_fish',isStaple:false},
  {id:'m27',canonicalName:'合いびき肉',defaultUnit:'g',category:'meat_fish',isStaple:false},
  {id:'m28',canonicalName:'鮭',defaultUnit:'切れ',category:'meat_fish',isStaple:false},
  {id:'m29',canonicalName:'ぶり',defaultUnit:'切れ',category:'meat_fish',isStaple:false},
  {id:'m30',canonicalName:'さば',defaultUnit:'切れ',category:'meat_fish',isStaple:false},
  {id:'m31',canonicalName:'えび',defaultUnit:'g',category:'meat_fish',isStaple:false},
  {id:'m32',canonicalName:'ツナ缶',defaultUnit:'缶',category:'meat_fish',isStaple:false},
  {id:'m33',canonicalName:'卵',defaultUnit:'個',category:'dairy_egg',isStaple:false},
  {id:'m34',canonicalName:'牛乳',defaultUnit:'ml',category:'dairy_egg',isStaple:false},
  {id:'m35',canonicalName:'バター',defaultUnit:'g',category:'dairy_egg',isStaple:false},
  {id:'m36',canonicalName:'生クリーム',defaultUnit:'ml',category:'dairy_egg',isStaple:false},
  {id:'m37',canonicalName:'豆腐',defaultUnit:'丁',category:'dairy_egg',isStaple:false},
  {id:'m38',canonicalName:'納豆',defaultUnit:'パック',category:'dairy_egg',isStaple:false},
  {id:'m39',canonicalName:'チーズ',defaultUnit:'g',category:'dairy_egg',isStaple:false},
  {id:'m40',canonicalName:'米',defaultUnit:'合',category:'grain_noodle',isStaple:false},
  {id:'m41',canonicalName:'パスタ',defaultUnit:'g',category:'grain_noodle',isStaple:false},
  {id:'m42',canonicalName:'うどん',defaultUnit:'玉',category:'grain_noodle',isStaple:false},
  {id:'m43',canonicalName:'そば',defaultUnit:'束',category:'grain_noodle',isStaple:false},
  {id:'m44',canonicalName:'春雨',defaultUnit:'g',category:'grain_noodle',isStaple:false},
  {id:'m45',canonicalName:'パン粉',defaultUnit:'g',category:'grain_noodle',isStaple:false},
  {id:'m46',canonicalName:'片栗粉',defaultUnit:'大さじ',category:'grain_noodle',isStaple:true},
  {id:'m47',canonicalName:'小麦粉',defaultUnit:'g',category:'grain_noodle',isStaple:false},
  {id:'m48',canonicalName:'醤油',defaultUnit:'大さじ',category:'seasoning',isStaple:true},
  {id:'m49',canonicalName:'砂糖',defaultUnit:'大さじ',category:'seasoning',isStaple:true},
  {id:'m50',canonicalName:'塩',defaultUnit:'小さじ',category:'seasoning',isStaple:true},
  {id:'m51',canonicalName:'みりん',defaultUnit:'大さじ',category:'seasoning',isStaple:false},
  {id:'m52',canonicalName:'酒',defaultUnit:'大さじ',category:'seasoning',isStaple:false},
  {id:'m53',canonicalName:'酢',defaultUnit:'大さじ',category:'seasoning',isStaple:true},
  {id:'m54',canonicalName:'味噌',defaultUnit:'大さじ',category:'seasoning',isStaple:false},
  {id:'m55',canonicalName:'ごま油',defaultUnit:'大さじ',category:'seasoning',isStaple:true},
  {id:'m56',canonicalName:'サラダ油',defaultUnit:'大さじ',category:'seasoning',isStaple:true},
  {id:'m57',canonicalName:'オリーブオイル',defaultUnit:'大さじ',category:'seasoning',isStaple:true},
  {id:'m58',canonicalName:'めんつゆ',defaultUnit:'大さじ',category:'seasoning',isStaple:false},
  {id:'m59',canonicalName:'ケチャップ',defaultUnit:'大さじ',category:'seasoning',isStaple:true},
  {id:'m60',canonicalName:'マヨネーズ',defaultUnit:'大さじ',category:'seasoning',isStaple:true},
  {id:'m61',canonicalName:'ポン酢',defaultUnit:'大さじ',category:'seasoning',isStaple:false},
  {id:'m62',canonicalName:'コンソメ',defaultUnit:'個',category:'canned_dried',isStaple:true},
  {id:'m63',canonicalName:'だし昆布',defaultUnit:'g',category:'canned_dried',isStaple:false},
  {id:'m64',canonicalName:'かつお節',defaultUnit:'g',category:'canned_dried',isStaple:false},
  {id:'m65',canonicalName:'乾燥わかめ',defaultUnit:'g',category:'canned_dried',isStaple:false},
  {id:'m66',canonicalName:'トマト缶',defaultUnit:'缶',category:'canned_dried',isStaple:false},
  {id:'m67',canonicalName:'白だし',defaultUnit:'大さじ',category:'seasoning',isStaple:false},
  {id:'m68',canonicalName:'鶏ガラスープの素',defaultUnit:'小さじ',category:'seasoning',isStaple:true},
  {id:'m69',canonicalName:'ごま',defaultUnit:'大さじ',category:'seasoning',isStaple:true},
  {id:'m70',canonicalName:'豆板醤',defaultUnit:'小さじ',category:'seasoning',isStaple:false},
  {id:'m71',canonicalName:'オイスターソース',defaultUnit:'大さじ',category:'seasoning',isStaple:false},
]

export const SAMPLE_RECIPES = [
  {
    id:'r01', name:'豚の生姜焼き', isDeleted:false, url:'', memo:'',
    createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(),
    ingredients:[
      {id:'i01',masterId:'m23',name:'豚バラ肉',amount:200,unit:'g',category:'meat_fish'},
      {id:'i02',masterId:'m01',name:'玉ねぎ',amount:1,unit:'個',category:'vegetable'},
      {id:'i03',masterId:'m15',name:'生姜',amount:1,unit:'個',category:'vegetable'},
      {id:'i04',masterId:'m48',name:'醤油',amount:2,unit:'大さじ',category:'seasoning'},
      {id:'i05',masterId:'m52',name:'酒',amount:1,unit:'大さじ',category:'seasoning'},
      {id:'i06',masterId:'m51',name:'みりん',amount:1,unit:'大さじ',category:'seasoning'},
    ]
  },
  {
    id:'r02', name:'肉じゃが', isDeleted:false, url:'', memo:'',
    createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(),
    ingredients:[
      {id:'i07',masterId:'m26',name:'牛こま切れ肉',amount:200,unit:'g',category:'meat_fish'},
      {id:'i08',masterId:'m02',name:'じゃがいも',amount:300,unit:'g',category:'vegetable'},
      {id:'i09',masterId:'m01',name:'玉ねぎ',amount:1,unit:'個',category:'vegetable'},
      {id:'i10',masterId:'m03',name:'にんじん',amount:1,unit:'本',category:'vegetable'},
      {id:'i11',masterId:'m48',name:'醤油',amount:3,unit:'大さじ',category:'seasoning'},
      {id:'i12',masterId:'m51',name:'みりん',amount:2,unit:'大さじ',category:'seasoning'},
      {id:'i13',masterId:'m49',name:'砂糖',amount:1,unit:'大さじ',category:'seasoning'},
    ]
  },
  {
    id:'r03', name:'鮭のホイル焼き', isDeleted:false, url:'', memo:'バターを多めに',
    createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(),
    ingredients:[
      {id:'i14',masterId:'m28',name:'鮭',amount:2,unit:'切れ',category:'meat_fish'},
      {id:'i15',masterId:'m10',name:'しめじ',amount:1,unit:'袋',category:'vegetable'},
      {id:'i16',masterId:'m35',name:'バター',amount:20,unit:'g',category:'dairy_egg'},
      {id:'i17',masterId:'m48',name:'醤油',amount:1,unit:'大さじ',category:'seasoning'},
    ]
  },
]

export function uuid() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = Math.random() * 16 | 0
    return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16)
  })
}
