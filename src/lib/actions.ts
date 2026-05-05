import type { MicroAction, MoodEntry } from '@/types'

const ACTIONS: MicroAction[] = [
  // 焦虑
  {
    id: 'breathe478',
    title: '做一次 4-7-8 呼吸',
    description: '吸气4秒，屏息7秒，呼气8秒，重复3次。',
    category: 'sensory',
    durationMin: 2,
    forEmotions: ['焦虑'],
  },
  {
    id: 'coldWrist',
    title: '冷水冲手腕30秒',
    description: '打开水龙头，让冷水流过手腕内侧，感受温度变化。',
    category: 'sensory',
    durationMin: 1,
    forEmotions: ['焦虑'],
  },
  {
    id: 'fiveThings',
    title: '说出5样能看到的东西',
    description: '环顾四周，慢慢说出5样你此刻能看到的东西，描述它们的颜色。',
    category: 'sensory',
    durationMin: 2,
    forEmotions: ['焦虑'],
  },
  {
    id: 'tidyDesk',
    title: '整理桌面一角',
    description: '只整理眼前一小块区域，把东西归位、擦一下灰。',
    category: 'task',
    durationMin: 5,
    forEmotions: ['焦虑'],
  },

  // 低落
  {
    id: 'walk5',
    title: '出门走5分钟',
    description: '不看手机，只是走，看看天空和路边的树。',
    category: 'movement',
    durationMin: 5,
    forEmotions: ['低落'],
  },
  {
    id: 'oldSong',
    title: '听一首老歌',
    description: '找一首你曾经喜欢的歌，闭上眼睛听一遍。',
    category: 'sensory',
    durationMin: 5,
    forEmotions: ['低落'],
  },
  {
    id: 'threeOkay',
    title: '写下3件不算糟的事',
    description: '不用很好，只是"不算糟"——比如"午饭味道还可以"。',
    category: 'task',
    durationMin: 3,
    forEmotions: ['低落'],
  },
  {
    id: 'sunlight',
    title: '去有光的地方站2分钟',
    description: '窗边、阳台、户外都可以，让眼睛接触自然光。',
    category: 'sensory',
    durationMin: 2,
    forEmotions: ['低落'],
  },

  // 愤怒
  {
    id: 'pillow',
    title: '用力捶枕头或床垫',
    description: '找个安全的地方，用力捶打15下，把气释放出来。',
    category: 'movement',
    durationMin: 2,
    forEmotions: ['愤怒'],
  },
  {
    id: 'stair',
    title: '快速爬楼梯或原地跑',
    description: '用身体的高强度运动释放肾上腺素，3分钟即可。',
    category: 'movement',
    durationMin: 3,
    forEmotions: ['愤怒'],
  },
  {
    id: 'writeTear',
    title: '把生气的事写下来然后撕掉',
    description: '不用完整句子，关键词也可以，写完后撕碎丢进垃圾桶。',
    category: 'task',
    durationMin: 5,
    forEmotions: ['愤怒'],
  },
  {
    id: 'coldFace',
    title: '用冷水洗脸',
    description: '把脸埋进冷水里几次，激活潜水反射，快速平复心跳。',
    category: 'sensory',
    durationMin: 2,
    forEmotions: ['愤怒'],
  },

  // 疲惫
  {
    id: 'closeEye',
    title: '闭眼休息5分钟',
    description: '设个闹钟，什么都不做，只是闭眼躺着或坐着。',
    category: 'sensory',
    durationMin: 5,
    forEmotions: ['疲惫'],
  },
  {
    id: 'warmWater',
    title: '喝一杯温水',
    description: '慢慢喝，感受水从口腔到胃部的温度变化。',
    category: 'sensory',
    durationMin: 2,
    forEmotions: ['疲惫', '焦虑'],
  },
  {
    id: 'neckStretch',
    title: '肩颈拉伸3分钟',
    description: '重点放松肩膀和颈部，这些地方最容易囤积紧张。',
    category: 'movement',
    durationMin: 3,
    forEmotions: ['疲惫'],
  },
  {
    id: 'earlyBed',
    title: '今天提早半小时躺下',
    description: '不用睡着，只是提前躺下，关灯，把手机放远。',
    category: 'task',
    durationMin: 1,
    forEmotions: ['疲惫'],
  },

  // 平静
  {
    id: 'window3',
    title: '看窗外3分钟',
    description: '找三样你之前没注意到的东西，观察它们的细节。',
    category: 'sensory',
    durationMin: 3,
    forEmotions: ['平静'],
  },
  {
    id: 'tea',
    title: '泡一杯茶慢慢喝',
    description: '感受水温、香气，小口喝，不用赶时间。',
    category: 'sensory',
    durationMin: 10,
    forEmotions: ['平静'],
  },
  {
    id: 'oneLine',
    title: '写一行日记',
    description: '只写一行，今天发生了什么或你注意到了什么。',
    category: 'task',
    durationMin: 2,
    forEmotions: ['平静', '愉悦'],
  },

  // 愉悦
  {
    id: 'shareJoy',
    title: '把开心的事分享给一个人',
    description: '发条消息、打个电话，或当面说一句"今天有件开心的事"。',
    category: 'connection',
    durationMin: 5,
    forEmotions: ['愉悦'],
  },
  {
    id: 'betterPlace',
    title: '做一件让环境变好的小事',
    description: '扔个垃圾、摆好鞋子、给植物浇水——任何微小正向行动。',
    category: 'task',
    durationMin: 3,
    forEmotions: ['愉悦'],
  },

  // 通用
  {
    id: 'message',
    title: '给一个熟人发消息',
    description: '不需要深聊，一句"最近怎么样"就可以。',
    category: 'connection',
    durationMin: 5,
    forEmotions: ['焦虑', '低落', '平静'],
  },
  {
    id: 'dish',
    title: '洗一个碗或擦一张桌子',
    description: '做一件可以被"完成"的小事，获得可控的成就感。',
    category: 'task',
    durationMin: 3,
    forEmotions: ['低落', '疲惫', '愤怒'],
  },
]

// 新手友好的低门槛任务（记录很少时优先推荐）
const SIMPLE_ACTIONS: MicroAction[] = ACTIONS.filter(
  (a) => a.durationMin <= 3 && ['sensory', 'task'].includes(a.category)
)

function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000
  return x - Math.floor(x)
}

export function getDailyAction(entries: MoodEntry[]): MicroAction {
  const today = new Date().setHours(0, 0, 0, 0)
  const todayEntries = entries.filter((e) => new Date(e.timestamp).setHours(0, 0, 0, 0) === today)

  // 新用户（记录很少）：推荐简单、低门槛的，降低启动阻力
  if (entries.length <= 2) {
    const idx = Math.floor(seededRandom(today) * SIMPLE_ACTIONS.length)
    return SIMPLE_ACTIONS[idx]
  }

  // 当天有记录：按最近一次情绪类型匹配
  if (todayEntries.length > 0) {
    const latest = todayEntries.sort((a, b) => b.timestamp - a.timestamp)[0]
    const matched = ACTIONS.filter((a) => a.forEmotions?.includes(latest.emotionType))
    if (matched.length > 0) {
      const idx = Math.floor(seededRandom(today + latest.intensity) * matched.length)
      return matched[idx]
    }
  }

  // 按历史高频情绪匹配
  const emotionCounts: Record<string, number> = {}
  for (const e of entries) {
    emotionCounts[e.emotionType] = (emotionCounts[e.emotionType] || 0) + 1
  }
  const sortedEmotions = Object.entries(emotionCounts).sort((a, b) => b[1] - a[1])
  for (const [emotion] of sortedEmotions) {
    const matched = ACTIONS.filter((a) => a.forEmotions?.includes(emotion))
    if (matched.length > 0) {
      const idx = Math.floor(seededRandom(today) * matched.length)
      return matched[idx]
    }
  }

  // 兜底：通用任务轮播
  const generic = ACTIONS.filter((a) => !a.forEmotions || a.forEmotions.length >= 3)
  const idx = Math.floor(seededRandom(today) * generic.length)
  return generic[idx]
}

export function getAllActions(): MicroAction[] {
  return ACTIONS
}
