import type { Place } from './types'

/**
 * 地點資料。座標為地圖頁顯示用的「概略位置」，
 * 實際導航一律使用 Google Maps 以 query（日文名稱）搜尋，避免座標誤差。
 */
export const places: Place[] = [
  // 台灣
  { id: 'zhubei', name: '竹北', ja: '竹北', query: '新竹縣竹北市', area: '台灣', category: 'station', lat: 24.839, lng: 121.004 },
  { id: 'tpe', name: '桃園國際機場', ja: '台湾桃園国際空港', query: '桃園國際機場', area: '台灣', category: 'airport', lat: 25.0797, lng: 121.2342 },

  // 新千歲
  { id: 'cts', name: '新千歲機場（國際線航廈）', ja: '新千歳空港 国際線ターミナル', query: '新千歳空港 国際線ターミナルビル', area: '新千歲', category: 'airport', lat: 42.7915, lng: 141.6855 },
  { id: 'cts-jr', name: 'JR 新千歲機場站', ja: '新千歳空港駅', query: '新千歳空港駅', area: '新千歲', category: 'station', lat: 42.7876, lng: 141.6809 },

  // 札幌
  { id: 'sapporo-sta', name: 'JR 札幌站', ja: '札幌駅', query: 'JR札幌駅', area: '札幌', category: 'station', lat: 43.0686, lng: 141.3508 },
  { id: 'kappa-sapporo', name: '札幌站前 河童 Liner 乘車處', ja: '札幌駅前 かっぱライナー号 乗り場', query: '札幌駅前 じょうてつバス かっぱライナー号 乗り場', area: '札幌', category: 'station', lat: 43.0677, lng: 141.3516 },
  { id: 'daimaru', name: '大丸札幌店', ja: '大丸札幌店', query: '大丸札幌店', area: '札幌', category: 'shop', lat: 43.0681, lng: 141.3489 },
  { id: 'nakajima-sta', name: '地鐵中島公園站', ja: '中島公園駅', query: '中島公園駅 札幌市営地下鉄', area: '札幌', category: 'station', lat: 43.0468, lng: 141.3536 },
  { id: 'vessel', name: 'Vessel Inn 札幌中島公園', ja: 'ベッセルイン札幌中島公園', query: 'ベッセルイン札幌中島公園', area: '札幌', category: 'stay', lat: 43.0478, lng: 141.3545 },
  { id: 'nakajima-park', name: '中島公園', ja: '中島公園', query: '中島公園 札幌', area: '札幌', category: 'sight', lat: 43.0445, lng: 141.3551 },
  { id: 'yoshiushi', name: '富良野和牛 よしうし 札幌本店', ja: 'ふらの和牛 よしうし 札幌本店', query: 'ふらの和牛よしうし 札幌本店', area: '札幌', category: 'food', lat: 43.0566, lng: 141.3567 },
  { id: 'kani-kato', name: '蟹鮨 加藤 札幌店', ja: '蟹鮨 加藤 札幌', query: '蟹鮨 加藤 札幌 南3条西1丁目', area: '札幌', category: 'food', lat: 43.0569, lng: 141.3577 },
  { id: 'jingu', name: '北海道神宮', ja: '北海道神宮', query: '北海道神宮', area: '札幌', category: 'sight', lat: 43.0544, lng: 141.3077 },
  { id: 'shiroi-koibito', name: '白色戀人公園', ja: '白い恋人パーク', query: '白い恋人パーク', area: '札幌', category: 'sight', lat: 43.0893, lng: 141.2713 },
  { id: 'misuzu', name: '美鈴咖啡 POLE TOWN', ja: 'CAFE工房 MISUZU', query: 'CAFE工房MISUZU 札幌 ポールタウン', area: '札幌', category: 'shop', lat: 43.0557092, lng: 141.3543903 },
  { id: 'tokyu-bic', name: '東急百貨・Bic Camera・澤光青果', ja: 'さっぽろ東急百貨店 ビックカメラ', query: 'ビックカメラ札幌店 東急百貨店 北4条西2丁目', area: '札幌', category: 'shop', lat: 43.06693779, lng: 141.35274144 },
  { id: 'marui-imai', name: '丸井今井 札幌本店（大通館 B1）', ja: '丸井今井 札幌本店 大通館', query: '丸井今井 札幌本店 大通館', area: '札幌', category: 'shop', lat: 43.0593, lng: 141.3543 },
  { id: 'susukino', name: '薄野', ja: 'すすきの', query: 'すすきの交差点', area: '札幌', category: 'sight', lat: 43.0555, lng: 141.3532 },
  { id: 'tanukikoji', name: '狸小路商店街', ja: '狸小路商店街', query: '狸小路商店街', area: '札幌', category: 'shop', lat: 43.0574, lng: 141.3522 },

  // 定山溪
  { id: 'kappa-jozankei', name: '定山溪溫泉東2丁目 巴士站', ja: '定山渓温泉東2丁目 バス停', query: '定山渓温泉東2丁目 バス停', area: '定山溪', category: 'station', lat: 42.9671, lng: 141.1648 },
  { id: 'yurakusoan', name: '定山溪 悠樂草庵', ja: '定山渓 ゆらく草庵', query: '定山渓 ゆらく草庵', area: '定山溪', category: 'stay', lat: 42.9668, lng: 141.1663 },
  { id: 'jozankei-shrine', name: '定山溪神社', ja: '定山渓神社', query: '定山渓神社', area: '定山溪', category: 'sight', lat: 42.9681, lng: 141.1682 },
  { id: 'gensen-park', name: '定山源泉公園', ja: '定山源泉公園', query: '定山源泉公園', area: '定山溪', category: 'sight', lat: 42.9661, lng: 141.1608 },
  { id: 'tsukimi-bridge', name: '月見橋', ja: '月見橋', query: '月見橋 定山渓', area: '定山溪', category: 'sight', lat: 42.9652, lng: 141.1612 },
  { id: 'onsengai', name: '定山溪溫泉街', ja: '定山渓温泉街', query: '定山渓温泉', area: '定山溪', category: 'sight', lat: 42.9663, lng: 141.1625 },
  { id: 'amenohi', name: '雨ノ日と雪ノ日', ja: '雨ノ日と雪ノ日', query: '雨ノ日と雪ノ日 定山渓', area: '定山溪', category: 'food', lat: 42.9683, lng: 141.1712 },
  { id: 'jozankei-bridge', name: '定山溪大橋', ja: '定山渓大橋', query: '定山渓大橋 札幌市南区定山渓温泉東2丁目', area: '定山溪', category: 'sight', lat: 42.96802, lng: 141.16727 },
  { id: 'futami', name: '二見吊橋（冬季封閉）', ja: '二見吊橋', query: '二見吊橋 定山渓', area: '定山溪', category: 'sight', lat: 42.9693, lng: 141.1543 },

  { id: 'kazemachi', name: 'カゼマチマート（秘密咖哩集合點）', ja: 'カゼマチマートと燻製デザイン研究所', query: 'カゼマチマートと燻製デザイン研究所 定山渓', area: '定山溪', category: 'food', lat: 42.9666, lng: 141.1585 },

  // 小樽
  { id: 'orgel', name: '小樽音樂盒堂 本館', ja: '小樽オルゴール堂 本館', query: '小樽オルゴール堂 本館', area: '小樽', category: 'sight', lat: 43.1911, lng: 141.0086 },
  { id: 'sakaimachi', name: '堺町通商店街', ja: '堺町通り商店街', query: '小樽 堺町通り商店街', area: '小樽', category: 'shop', lat: 43.1933, lng: 141.0055 },
  { id: 'kitaichi', name: '北一硝子', ja: '北一硝子 三号館', query: '北一硝子 三号館', area: '小樽', category: 'shop', lat: 43.1942, lng: 141.0046 },
  { id: 'zenan', name: 'おたる政寿司 ぜん庵', ja: 'おたる政寿司 ぜん庵', query: 'おたる政寿司 ぜん庵 色内1-2-1', area: '小樽', category: 'food', lat: 43.1992, lng: 140.9987 },
  { id: 'canal', name: '小樽運河', ja: '小樽運河（浅草橋）', query: '小樽運河 浅草橋', area: '小樽', category: 'sight', lat: 43.1983, lng: 141.0007 },
  { id: 'otaru-sta', name: 'JR 小樽站', ja: '小樽駅', query: 'JR小樽駅', area: '小樽', category: 'station', lat: 43.1977, lng: 140.9937 },
]

export const placeById: Record<string, Place> = Object.fromEntries(places.map((p) => [p.id, p]))

export function getPlace(id?: string): Place | undefined {
  return id ? placeById[id] : undefined
}
