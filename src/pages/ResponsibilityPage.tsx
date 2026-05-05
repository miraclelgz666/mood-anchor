import { useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import type { Responsibility } from '@/types'
import { ResponsibilityList } from '@/components/ResponsibilityList'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowLeft, Plus } from 'lucide-react'

interface ResponsibilityPageProps {
  items: Responsibility[]
  onAdd: (r: Responsibility) => void
  onUpdate: (r: Responsibility) => void
  onDelete: (id: string) => void
  onBack: () => void
}

const CATEGORIES: { value: Responsibility['category']; label: string }[] = [
  { value: 'plant', label: '植物' },
  { value: 'pet', label: '宠物' },
  { value: 'daily_task', label: '每日事务' },
  { value: 'weekly_task', label: '每周事务' },
]

const PRESETS: Record<Responsibility['category'], string[]> = {
  plant: ['多肉', '仙人掌', '绿萝', '薄荷', '龟背竹', '其他'],
  pet: ['小猫', '小狗', '仓鼠', '鱼', '鹦鹉', '其他'],
  daily_task: ['整理桌面', '出门散步', '喝一杯温水', '整理床铺', '其他'],
  weekly_task: ['大扫除', '换床单', '给朋友打电话', '其他'],
}

export function ResponsibilityPage({ items, onAdd, onUpdate, onDelete, onBack }: ResponsibilityPageProps) {
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState<Responsibility['category']>('plant')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const r: Responsibility = {
      id: uuidv4(),
      userId: '',
      title: title || '未命名',
      description: description || '',
      category,
      createdAt: Date.now(),
      checkIns: [],
    }
    onAdd(r)
    setTitle('')
    setDescription('')
    setCategory('plant')
    setShowForm(false)
  }

  const handleCheckIn = (id: string) => {
    const item = items.find((x) => x.id === id)
    if (!item) return
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const updated: Responsibility = {
      ...item,
      checkIns: [...item.checkIns, { date: today.getTime() }],
    }
    onUpdate(updated)
  }

  return (
    <div className="space-y-5 pb-8">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={onBack} className="text-warm-500 hover:text-warm-800">
          <ArrowLeft className="w-4 h-4 mr-1" />
          返回
        </Button>
        <h1 className="text-xl font-bold text-warm-900">小照料</h1>
      </div>

      <p className="text-sm text-warm-500 leading-relaxed">
        照顾一件真实的小事，用可控的成就感重建与世界的连接。
      </p>

      {!showForm && (
        <Button onClick={() => setShowForm(true)} className="w-full rounded-xl h-12">
          <Plus className="w-4 h-4 mr-1" />
          添加照料
        </Button>
      )}

      {showForm && (
        <Card className="border-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">新增照料</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label className="text-warm-600">类型</Label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c.value}
                      type="button"
                      onClick={() => setCategory(c.value)}
                      className={`px-3.5 py-2 rounded-xl text-sm border transition-all duration-200 ${
                        category === c.value
                          ? 'bg-sage-50 text-sage-700 border-sage-200 shadow-soft'
                          : 'bg-white/60 text-warm-500 border-warm-200 hover:bg-warm-50'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label className="text-warm-600">具体是什么（选一项或自己写）</Label>
                <div className="flex flex-wrap gap-2">
                  {PRESETS[category].map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setTitle(p === '其他' ? '' : p)}
                      className={`px-2.5 py-1 rounded-lg text-xs border transition-colors ${
                        title === p && p !== '其他'
                          ? 'bg-sage-50 text-sage-700 border-sage-200'
                          : 'bg-white/60 text-warm-500 border-warm-200 hover:bg-warm-50'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="r-title" className="text-warm-600">名称</Label>
                <Input id="r-title" placeholder="例如：窗台上的多肉" value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="r-desc" className="text-warm-600">描述（可选）</Label>
                <Textarea id="r-desc" placeholder="例如：每天看看它，一周浇一次水" value={description} onChange={(e) => setDescription(e.target.value)} />
              </div>
              <div className="flex gap-2">
                <Button type="submit" className="flex-1 rounded-xl">保存</Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="rounded-xl border-warm-200">取消</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <ResponsibilityList items={items} onCheckIn={handleCheckIn} onDelete={onDelete} />
    </div>
  )
}
