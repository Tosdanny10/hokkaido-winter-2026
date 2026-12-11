// 隱私與價格掃描：公開檔案中不得出現金額、票價、電話、Email、訂位代號等資訊
// 用法：node scripts/privacy-scan.mjs [dir...]（預設掃描 src public index.html README.md dist）
import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs'
import { join, extname } from 'node:path'

const targets = process.argv.slice(2).length ? process.argv.slice(2) : ['src', 'public', 'index.html', 'README.md', 'dist']
const TEXT = new Set(['.ts', '.tsx', '.js', '.mjs', '.css', '.html', '.json', '.md', '.webmanifest', '.svg', '.txt', '.yml'])

const rules = [
  ['貨幣符號＋數字', /[¥￥$＄]\s?\d/],
  ['數字＋貨幣單位', /\d[\d,，.]*\s?(円|元|日圓|日幣|台幣|新台幣|圓)(?![一-鿿]*(?:路|山|町))/],
  ['貨幣代碼', /\b(?:TWD|JPY|NTD|USD)\b|\bNT\$/],
  ['價格欄位', /["']?(?:price|fare|budget|cost)["']?\s*[:=]\s*\d/i],
  ['電話號碼', /(?<![\d.])0\d{1,4}-\d{2,4}-\d{3,4}(?!\d)|\b0120-\d{2,3}-\d{3}\b/],
  ['Email', /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(?:com|jp|tw|net|org)\b/],
  ['訂位代號／確認號碼字樣', /(?:訂位代號|確認號碼|予約番号|booking ?ref(?:erence)?|PNR)\s*[:：]\s*[A-Z0-9]{5,}/i],
]

const hits = []
function scan(path) {
  if (!existsSync(path)) return
  const st = statSync(path)
  if (st.isDirectory()) {
    for (const f of readdirSync(path)) {
      if (f === 'node_modules' || f.startsWith('.git')) continue
      scan(join(path, f))
    }
    return
  }
  if (!TEXT.has(extname(path))) return
  // 第三方函式庫打包後的 JS 很大，略過 vendor 內容中與資料無關的 workbox runtime
  if (/workbox-[\w]+\.js$/.test(path)) return
  const lines = readFileSync(path, 'utf8').split('\n')
  lines.forEach((line, i) => {
    for (const [name, re] of rules) {
      const m = line.match(re)
      if (m) hits.push(`${path}:${i + 1} [${name}] …${line.slice(Math.max(0, m.index - 30), m.index + 40).trim()}…`)
    }
  })
}
targets.forEach(scan)
if (hits.length) {
  console.error(`❌ 發現 ${hits.length} 筆可能的價格或私人資訊：\n` + hits.join('\n'))
  process.exit(1)
}
console.log(`✅ 隱私／價格掃描通過（${targets.join(', ')}）`)
