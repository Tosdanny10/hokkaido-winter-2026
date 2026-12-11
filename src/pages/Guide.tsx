import { Clock, CreditCard, Languages, Phone, Shirt, Smartphone, Snowflake, Wifi } from 'lucide-react'
import { Card, LinkButton, PageHeader } from '../components/ui'
import { Weather } from '../components/Weather'
import { L } from '../data/links'

const sections = [
  {
    icon: Clock,
    title: '時差',
    items: ['日本比台灣快 1 小時。', '網站中台灣段（開車、桃園機場）使用台灣時間，日本段使用日本時間，每個行程都有標示。'],
  },
  {
    icon: Snowflake,
    title: '雪地行走',
    items: ['穿有防滑鞋底的雪靴，步伐放小、重心放低，像企鵝一樣走。', '地下街、車站出入口與斜坡最容易滑倒。', '定山溪神社石階、小樽坂道請扶著扶手。'],
  },
  {
    icon: Shirt,
    title: '保暖穿搭',
    items: ['洋蔥式穿法：發熱衣＋毛衣＋防風防水外套。', '室內暖氣很強，外套要方便穿脫。', '手套、毛帽、圍巾、暖暖包；手機在低溫下耗電快，帶行動電源。'],
  },
  {
    icon: Smartphone,
    title: '入境與網路',
    items: ['出發前完成 Visit Japan Web，入境時出示 QR Code。', 'eSIM 建議出發前安裝，抵達後再開啟數據漫遊。', '把這個網站「加入主畫面」，行程與交通說明可以離線瀏覽。'],
  },
  {
    icon: CreditCard,
    title: '交通卡與付款',
    items: ['JR 與札幌地鐵可使用 IC 卡（Kitaca、Suica 等），也可用售票機購票。', '河童 Liner 為預約制，使用 QUICK TRIP 電子車票。'],
  },
  {
    icon: Languages,
    title: '實用日文',
    items: ['荷物を預かっていただけますか？（可以幫我寄放行李嗎？）', '〇〇行きはどこですか？（往〇〇的車在哪裡搭？）', 'すみません、写真を撮っていただけますか？（可以幫我們拍照嗎？）'],
  },
  {
    icon: Phone,
    title: '緊急聯絡',
    items: ['日本報警：110；火災、救護車：119。', '駐日代表處札幌分處的聯絡方式請查外交部領事事務局網站。'],
  },
  {
    icon: Wifi,
    title: '離線使用說明',
    items: ['已快取：每日行程、住宿、交通說明、待辦事項與插圖。', '需要網路：電子車票、航空公司與訂房網站、Google Maps、天氣預報、地圖圖磚。'],
  },
]

export function Guide() {
  return (
    <div className="space-y-6">
      <PageHeader en="TRAVEL GUIDE" title="旅遊資訊">
        冬季北海道的小提醒。
      </PageHeader>
      <div className="grid gap-4 md:grid-cols-2">
        {sections.map((s) => (
          <Card key={s.title} as="section" className="p-5">
            <h2 className="mb-2 flex items-center gap-2 font-bold text-ink">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ice">
                <s.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              {s.title}
            </h2>
            <ul className="space-y-1.5 text-[13px] leading-relaxed text-ink">
              {s.items.map((i) => (
                <li key={i} lang={/[ぁ-ん]/.test(i) ? 'ja' : undefined}>
                  ・{i}
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
      <Weather />
      <Card as="section" className="p-5">
        <h2 className="mb-2 font-bold text-ink">加入 iPhone 主畫面</h2>
        <ol className="list-decimal space-y-1 pl-5 text-[13px] leading-relaxed text-ink">
          <li>用 Safari 開啟本網站。</li>
          <li>點下方工具列的「分享」按鈕。</li>
          <li>選擇「加入主畫面」，名稱保留「Ting & Pai 北海道冬旅」後按「新增」。</li>
          <li>從主畫面圖示開啟，就會以全螢幕 App 模式顯示；在有網路時打開一次，之後即可離線看行程。</li>
        </ol>
      </Card>
      <div className="flex flex-wrap gap-2">
        <LinkButton href={L.vjw}>Visit Japan Web</LinkButton>
        <LinkButton href={L.jma}>日本氣象廳</LinkButton>
        <LinkButton href={L.jrOperation}>JR 北海道 列車運行情報</LinkButton>
      </div>
    </div>
  )
}
