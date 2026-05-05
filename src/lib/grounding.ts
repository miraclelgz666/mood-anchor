import type { MoodEntry } from '@/types'

export interface GroundingStep {
  label: string
  count: number
  prompts: string[]
}

export interface GroundingKit {
  id: string
  name: string
  description: string
  forEmotions: string[]
  steps: GroundingStep[]
}

const KITS: GroundingKit[] = [
  {
    id: 'sensory',
    name: '感官锚定',
    description: '如果此刻情绪很强烈，试试这个 30 秒感官锚定练习。它不会消除情绪，但能让你从漩涡中暂时出来，喘口气。',
    forEmotions: ['焦虑', '其他'],
    steps: [
      {
        label: '看',
        count: 3,
        prompts: [
          '说出你现在能看到的【3】样东西，并描述它们的颜色。',
          '找到你周围【3】样蓝色的东西，说出它们的名字。',
          '观察你视线范围内【3】样有纹理的东西，描述它们的表面。',
        ],
      },
      {
        label: '听',
        count: 2,
        prompts: [
          '说出你现在能听到的【2】种声音，并描述它们的远近。',
          '闭上眼睛，辨别离你最近和最远的【2】种声音。',
          '听【2】种持续的声音（如空调、车流），专注于它们的节奏。',
        ],
      },
      {
        label: '触',
        count: 1,
        prompts: [
          '说出你现在能摸到的【1】样东西，并描述它的温度和质感。',
          '用手掌贴住一个平面，感受它的温度和硬度。',
          '用手指轻敲一个物体，感受它的震动和回声。',
        ],
      },
    ],
  },
  {
    id: 'breath',
    name: '呼吸降温',
    description: '愤怒时心跳很快，试试用呼吸和冷刺激让身体降温，把火降下来。',
    forEmotions: ['愤怒'],
    steps: [
      {
        label: '吸',
        count: 4,
        prompts: [
          '用鼻子深吸气，数【4】秒，感受腹部慢慢鼓起。',
          '想象吸入的是凉凉的空气，慢慢数【4】秒吸满。',
          '吸气【4】秒，专注于空气流过鼻腔的感觉。',
        ],
      },
      {
        label: '呼',
        count: 6,
        prompts: [
          '用嘴巴缓缓呼气，数【6】秒，把热气吐出去。',
          '想象愤怒随着呼气离开身体，慢慢数【6】秒。',
          '呼气【6】秒，发出轻微的"呼——"声。',
        ],
      },
      {
        label: '冷',
        count: 1,
        prompts: [
          '用冷水冲手腕或把脸埋进冷水里，坚持【1】次。',
          '握住一杯冰水，感受凉意从手掌传到手臂。',
          '含一口凉水，感受口腔温度下降。',
        ],
      },
    ],
  },
  {
    id: 'kindness',
    name: '自我关怀',
    description: '低落的时候，先给自己一点善意。不需要马上好起来，只是先不责怪自己。',
    forEmotions: ['低落'],
    steps: [
      {
        label: '承认',
        count: 1,
        prompts: [
          '把手放在胸口，对自己说："这很难，我确实很难受。"',
          '深呼吸一次，对自己说："我现在的感受是真实的。"',
          '轻轻抱住自己，对自己说："我正在经历一段艰难的时间。"',
        ],
      },
      {
        label: '允许',
        count: 1,
        prompts: [
          '对自己说："我不需要现在就振作起来。"',
          '对自己说："我可以暂时就这样，不需要急着改变。"',
          '对自己说："感到低落不是我的错，这很正常。"',
        ],
      },
      {
        label: '陪伴',
        count: 1,
        prompts: [
          '对自己说："我会陪着自己，一步一步来。"',
          '对自己说："就像对待一个好朋友一样对待自己。"',
          '对自己说："这种感觉会过去的，我会慢慢好起来。"',
        ],
      },
    ],
  },
  {
    id: 'bodyScan',
    name: '身体重启',
    description: '累到动不了的时候，让身体先松下来，而不是硬撑。',
    forEmotions: ['疲惫'],
    steps: [
      {
        label: '眉',
        count: 1,
        prompts: [
          '闭上眼睛，把注意力放在眉毛之间，感受那里的紧张，然后让它松下来。',
          '皱紧眉头3秒，然后突然松开，感受放松后的差别。',
        ],
      },
      {
        label: '肩',
        count: 1,
        prompts: [
          '耸起肩膀贴近耳朵，坚持3秒，然后突然落下，感受重力。',
          '慢慢转动肩膀画圈，顺时针3次，逆时针3次。',
        ],
      },
      {
        label: '手',
        count: 1,
        prompts: [
          '用力握拳5秒，然后突然松开，感受血液流回指尖。',
          '轻轻甩动手腕10次，像甩掉水滴一样甩掉紧张。',
        ],
      },
    ],
  },
]

function seededPick(arr: string[], seed: number): string {
  const idx = Math.floor(((Math.sin(seed) * 10000) % 1 + 1) % 1 * arr.length)
  return arr[idx]
}

export function getAllKits(): GroundingKit[] {
  return KITS
}

export function getKitById(id: string): GroundingKit | undefined {
  return KITS.find((k) => k.id === id)
}

export function getRecommendedKit(entries: MoodEntry[]): GroundingKit {
  const today = new Date().setHours(0, 0, 0, 0)
  const todayEntries = entries.filter(
    (e) => new Date(e.timestamp).setHours(0, 0, 0, 0) === today
  )

  let targetEmotion = ''
  if (todayEntries.length > 0) {
    const latest = todayEntries.sort((a, b) => b.timestamp - a.timestamp)[0]
    targetEmotion = latest.emotionType
  }

  const matched = KITS.find((k) => k.forEmotions.includes(targetEmotion))
  if (matched) return matched

  // 兜底：返回感官锚定
  return KITS[0]
}

export function getGroundingText(kit: GroundingKit, stepIndex: number): string {
  const step = kit.steps[stepIndex]
  if (!step) return ''
  const seed = new Date().getDate() // 按日期轮播文案
  return seededPick(step.prompts, seed)
}
