export interface Coin {
  symbol: string
  price: string
}

export interface MiniTickerMessage {
  s: string
  c: string
}

export interface CombinedMiniTickerMessage {
  stream: string
  data: MiniTickerMessage
}

