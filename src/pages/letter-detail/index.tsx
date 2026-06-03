import { View, Text, ScrollView, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { useState } from 'react'
import { ArrowLeft, Settings, Pencil, Trash2, Eye, Heart, Share2 } from 'lucide-react-taro'
import { Button } from '@/components/ui/button'
import './index.css'

// 模拟信件数据
const mockLetter = {
  id: 'letter-1',
  recipientType: 'ex',
  recipientLabel: '前任',
  content: '分开已经三个月了。我删掉了所有关于你的联系方式，但那些回忆却像顽固的污渍，怎么也洗不掉。\n\n昨天路过我们常去的那家咖啡店，下意识想点两杯拿铁。掏出手机的瞬间，才想起已经没有那个"另一个人"了。\n\n我很好。真的。',
  images: ['https://picsum.photos/400/300?random=1'],
  createdAt: '2024-01-15 21:30',
  status: 'healing', // pending | healing | completed
}

const statusLabels = {
  pending: { text: '待释怀', color: 'text-warning bg-amber-100' },
  healing: { text: '释怀中', color: 'text-primary bg-primary-container' },
  completed: { text: '已释怀', color: 'text-success bg-green-100' },
}

/**
 * 信件详情页
 */
const LetterDetailPage = () => {
  const [showMenu, setShowMenu] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const letter = mockLetter

  // 视角切换
  const handlePerspectiveSwitch = () => {
    Taro.navigateTo({ url: `/pages/perspective/index?id=${letter.id}` })
  }

  // 释怀引导
  const handleHealingGuide = () => {
    Taro.navigateTo({ url: `/pages/healing/index?id=${letter.id}` })
  }

  // 编辑信件
  const handleEdit = () => {
    setShowMenu(false)
    Taro.navigateTo({ url: `/pages/write/index?edit=${letter.id}` })
  }

  // 删除信件
  const handleDelete = () => {
    setShowDeleteConfirm(true)
    setShowMenu(false)
  }

  // 确认删除
  const handleConfirmDelete = () => {
    Taro.showToast({ title: '信件已删除', icon: 'success' })
    setTimeout(() => {
      Taro.navigateBack()
    }, 1500)
  }

  // 分享到公开墙
  const handleShare = () => {
    Taro.showModal({
      title: '分享到公开墙',
      content: '信件将匿名发布到公开墙，确定分享吗？',
      success: (res) => {
        if (res.confirm) {
          Taro.showToast({ title: '分享成功', icon: 'success' })
        }
      },
    })
  }

  return (
    <View className="min-h-screen bg-background">
      {/* 顶部导航 */}
      <View className="flex items-center justify-between px-4 py-3 bg-card border-b border-border">
        <View onClick={() => Taro.navigateBack()}>
          <ArrowLeft size={20} color="#B8643A" className="text-foreground" />
        </View>
        <Text className="text-base font-semibold text-foreground">我的信</Text>
        <View onClick={() => setShowMenu(!showMenu)}>
          <Settings size={20} color="#B8643A" className="text-foreground" />
        </View>
      </View>

      {/* 菜单弹窗 */}
      {showMenu && (
        <View className="fixed top-14 right-4 bg-card rounded-xl shadow-float z-50 overflow-hidden">
          <View 
            className="flex items-center gap-2 px-4 py-3 active:bg-muted"
            onClick={handleEdit}
          >
            <Pencil size={16} color="#B8643A" className="text-foreground" />
            <Text className="text-sm text-foreground">编辑信件</Text>
          </View>
          <View 
            className="flex items-center gap-2 px-4 py-3 active:bg-muted border-t border-border"
            onClick={handleDelete}
          >
            <Trash2 size={16} color="#EF4444" />
            <Text className="text-sm text-error">删除信件</Text>
          </View>
        </View>
      )}

      <ScrollView scrollY className="h-[calc(100vh-180px)]">
        {/* 信件信息 */}
        <View className="px-4 py-4">
          <View className="flex items-center gap-2 mb-2">
            <View className="px-2 py-1 bg-primary-container rounded-md">
              <Text className="text-xs text-primary">致{letter.recipientLabel}</Text>
            </View>
            <View className={`px-2 py-1 rounded-md ${statusLabels[letter.status].color}`}>
              <Text className="text-xs">{statusLabels[letter.status].text}</Text>
            </View>
          </View>
          <Text className="text-xs text-muted-foreground">{letter.createdAt}</Text>
        </View>

        {/* 信件图片 */}
        {letter.images.length > 0 && (
          <View className="px-4 mb-4">
            <View className="flex gap-2 overflow-x-auto">
              {letter.images.map((img, index) => (
                <Image 
                  key={index}
                  src={img}
                  className="w-40 h-30 rounded-xl"
                  mode="aspectFill"
                />
              ))}
            </View>
          </View>
        )}

        {/* 信件内容 */}
        <View className="px-4 pb-4">
          <View className="bg-surface rounded-2xl p-4 shadow-card">
            <Text className="text-sm text-foreground leading-relaxed whitespace-pre-wrap">
              {letter.content}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* 功能操作区 */}
      <View className="fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-3">
        <View className="flex gap-2 mb-3">
          <View 
            className="flex-1 flex flex-col items-center gap-1 py-2 rounded-xl bg-primary-container active:opacity-60"
            onClick={handlePerspectiveSwitch}
          >
            <Eye size={20} color="#B8643A" />
            <Text className="text-xs text-primary">视角切换</Text>
          </View>
          <View 
            className="flex-1 flex flex-col items-center gap-1 py-2 rounded-xl bg-secondary-container active:opacity-60"
            onClick={handleHealingGuide}
          >
            <Heart size={20} color="#6D7B45" />
            <Text className="text-xs text-secondary">释怀引导</Text>
          </View>
          <View 
            className="flex-1 flex flex-col items-center gap-1 py-2 rounded-xl bg-muted active:opacity-60"
            onClick={handleShare}
          >
            <Share2 size={20} color="#6B5E4D" />
            <Text className="text-xs text-muted-foreground">分享</Text>
          </View>
        </View>
      </View>

      {/* 删除确认弹窗 */}
      {showDeleteConfirm && (
        <View className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setShowDeleteConfirm(false)}>
          <View className="mx-6 bg-card rounded-2xl p-5" onClick={(e) => e.stopPropagation()}>
            <Text className="block text-base font-semibold text-foreground text-center mb-2">确定要烧掉这封信吗？</Text>
            <Text className="block text-sm text-muted-foreground text-center mb-4">烧掉后信件将永久删除，无法恢复</Text>
            <View className="flex gap-3">
              <Button className="flex-1 bg-muted text-foreground py-2 rounded-xl" onClick={() => setShowDeleteConfirm(false)}>
                再想想
              </Button>
              <Button className="flex-1 bg-error text-white py-2 rounded-xl" onClick={handleConfirmDelete}>
                烧掉
              </Button>
            </View>
          </View>
        </View>
      )}
    </View>
  )
}

export default LetterDetailPage
