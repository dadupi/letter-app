import { View, Text, ScrollView, Image } from '@tarojs/components'
import Taro, { useShareAppMessage, useShareTimeline } from '@tarojs/taro'
import { useState, useEffect } from 'react'
import {
  Search, Heart, MessageSquare, HeartOff, Users, Sparkles, Clock, PawPrint, ShieldOff, Cloud, Flame, Share2, X, Send
} from 'lucide-react-taro'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Network } from '@/network'
import './index.css'

// 热门标签
const hotTags = ['遗憾', '释怀', '感恩', '思念', '原谅', '告别', '成长']

// 收信人类型
const recipientTypes = [
  { key: 'all', label: '全部' },
  { key: 'ex', label: '前任' },
  { key: 'parents', label: '父母' },
  { key: 'self', label: '自己' },
  { key: 'old-friend', label: '故人' },
  { key: 'pet', label: '宠物' },
  { key: 'hurter', label: '伤害者' },
  { key: 'departed', label: '逝者' },
]

// 评论类型
interface Comment {
  id: string
  content: string
  created_at: string
  anonymous_name: string
}

// 信件类型
interface Letter {
  id: string
  recipient_type: string
  content: string
  images: string[]
  emotion_tags: string[]
  anonymous_name: string
  created_at: string
  is_public: boolean
  likes_count: number
  comments_count: number
  is_liked?: boolean
  comments?: Comment[]
}

// 内置信件数据（作为默认展示）
const builtinLetters: Letter[] = [
  {
    id: 'builtin-1',
    recipient_type: 'ex',
    content: '其实我一直想跟你说声谢谢。不是因为你的离开，而是因为你让我学会了独立。那年的分离很痛，但如果没有那场痛，我不会成为今天的自己。希望你现在过得好，真的。',
    images: [],
    emotion_tags: ['释怀', '感恩'],
    anonymous_name: '树洞用户A1B',
    created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    is_public: true,
    likes_count: 128,
    comments_count: 1,
    is_liked: false,
  },
  {
    id: 'builtin-2',
    recipient_type: 'parents',
    content: '爸，你走后的第五年，我终于读懂了你当年的沉默。那些你不说的话，原来都是爱。我现在也在学着做一个父亲，才明白你有多难。来世，我想听你再说一次："回家吃饭。"',
    images: [],
    emotion_tags: ['思念', '感恩'],
    anonymous_name: '树洞用户C2D',
    created_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    is_public: true,
    likes_count: 256,
    comments_count: 0,
    is_liked: false,
  },
  {
    id: 'builtin-3',
    recipient_type: 'self',
    content: '亲爱的自己，这一年你辛苦了。虽然有很多遗憾，但你已经做得很好了。不要太苛刻，不要总是苛责自己。你值得被温柔以待，特别是被你自己。',
    images: [],
    emotion_tags: ['成长', '释怀'],
    anonymous_name: '树洞用户E3F',
    created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    is_public: true,
    likes_count: 89,
    comments_count: 1,
    is_liked: false,
  },
  {
    id: 'builtin-4',
    recipient_type: 'pet',
    content: '小家伙，今天是你走丢的第122天。我把你最爱的小球放在了窗台上，好像你还趴在那里晒太阳。小区门口我贴了你的照片，希望有好心人看见你。妈妈想你了。',
    images: [],
    emotion_tags: ['思念', '遗憾'],
    anonymous_name: '树洞用户G4H',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    is_public: true,
    likes_count: 312,
    comments_count: 2,
    is_liked: false,
  },
  {
    id: 'builtin-5',
    recipient_type: 'old-friend',
    content: '嘿，小琳，我今天又为你折了一只千纸鹤，继续默默的祝福你。还记得那个夏天我们一起看星星吗？虽然我们各奔东西了，但我永远记得你说的那句："做自己，不要怕。"',
    images: [],
    emotion_tags: ['思念', '感恩'],
    anonymous_name: '树洞用户I5J',
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    is_public: true,
    likes_count: 167,
    comments_count: 0,
    is_liked: false,
  },
  {
    id: 'builtin-6',
    recipient_type: 'departed',
    content: '奶奶，又到了吃饺子的日子。这次我终于学会了你教我的那个馅料，韭菜鸡蛋，不放肉，就像你说的那样。吃着饺子，眼泪就下来了。希望你在那边也能尝到。',
    images: [],
    emotion_tags: ['思念', '感恩'],
    anonymous_name: '树洞用户K6L',
    created_at: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    is_public: true,
    likes_count: 423,
    comments_count: 1,
    is_liked: false,
  },
]

// 获取收信人标签
const getRecipientLabel = (type: string) => {
  const labels: Record<string, string> = {
    ex: '致前任',
    parents: '致父母',
    self: '致自己',
    'old-friend': '致故人',
    pet: '致宠物',
    hurter: '致伤害者',
    departed: '致逝者',
  }
  return labels[type] || '致某人'
}

// 获取收信人图标
const getRecipientIcon = (type: string) => {
  const icons: Record<string, typeof HeartOff> = {
    ex: HeartOff,
    parents: Users,
    self: Sparkles,
    'old-friend': Clock,
    pet: PawPrint,
    hurter: ShieldOff,
    departed: Cloud,
  }
  return icons[type] || HeartOff
}

// 获取收信人颜色
const getRecipientColor = (type: string) => {
  const colors: Record<string, { color: string; bgColor: string; iconColor: string }> = {
    ex: { color: 'text-primary', bgColor: 'bg-primary-container', iconColor: '#B8643A' },
    parents: { color: 'text-secondary', bgColor: 'bg-secondary-container', iconColor: '#6D7B45' },
    self: { color: 'text-amber-700', bgColor: 'bg-amber-100', iconColor: '#B45309' },
    'old-friend': { color: 'text-primary', bgColor: 'bg-primary-container', iconColor: '#B8643A' },
    pet: { color: 'text-amber-700', bgColor: 'bg-amber-100', iconColor: '#B45309' },
    hurter: { color: 'text-red-600', bgColor: 'bg-red-100', iconColor: '#DC2626' },
    departed: { color: 'text-slate-600', bgColor: 'bg-slate-100', iconColor: '#475569' },
  }
  return colors[type] || { color: 'text-muted-foreground', bgColor: 'bg-muted', iconColor: '#6B5E4D' }
}

// 格式化时间
const formatTime = (dateStr: string) => {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)
  const days = Math.floor(diff / 86400000)
  
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 7) return `${days}天前`
  return date.toLocaleDateString('zh-CN')
}

/**
 * 公开墙页面
 */
const WallPage = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [letters, setLetters] = useState<Letter[]>(builtinLetters)
  const [, setLoading] = useState(false)
  const [shareLetter, setShareLetter] = useState<Letter | null>(null)
  const [commentLetter, setCommentLetter] = useState<Letter | null>(null)
  const [newComment, setNewComment] = useState('')
  const [letterComments, setLetterComments] = useState<Comment[]>([])

  // 加载公开信件
  useEffect(() => {
    loadPublicLetters()
  }, [activeFilter])

  const loadPublicLetters = async () => {
    setLoading(true)
    try {
      const res = await Network.request({
        url: `/api/letters/public?type=${activeFilter}`,
        method: 'GET',
      })
      console.log('公开墙响应:', res.data)
      
      if (res.data?.code === 0 && res.data?.data) {
        // 合并后端数据和内置数据，去重
        const backendLetters = res.data.data || []
        if (backendLetters.length > 0) {
          // 后端数据放前面，内置数据补充在后面
          const backendIds = new Set(backendLetters.map((l: Letter) => l.id))
          const mergedLetters = [...backendLetters, ...builtinLetters.filter(l => !backendIds.has(l.id))]
          setLetters(mergedLetters)
        } else {
          setLetters(builtinLetters)
        }
      }
    } catch (error) {
      console.error('加载公开信件失败:', error)
      // 失败时使用内置数据
      setLetters(builtinLetters)
    } finally {
      setLoading(false)
    }
  }

  // 配置分享给朋友
  useShareAppMessage(() => {
    if (shareLetter) {
      return {
        title: `一封写给${getRecipientLabel(shareLetter.recipient_type)}的信 - 还未寄出的信`,
        path: '/pages/wall/index',
        imageUrl: '' // 可以设置分享图片
      }
    }
    return {
      title: '有些话，说出来才能放下 - 还未寄出的信',
      path: '/pages/wall/index'
    }
  })

  // 配置分享到朋友圈
  useShareTimeline(() => {
    if (shareLetter) {
      return {
        title: `一封写给${getRecipientLabel(shareLetter.recipient_type)}的信`,
        query: '',
        imageUrl: ''
      }
    }
    return {
      title: '有些话，说出来才能放下 - 还未寄出的信'
    }
  })

  // 筛选信件
  const filteredLetters = activeFilter === 'all' 
    ? letters 
    : letters.filter(l => l.recipient_type === activeFilter)

  // 点赞/取消点赞
  const handleLike = async (letter: Letter) => {
    try {
      if (letter.is_liked) {
        // 取消点赞
        await Network.request({
          url: `/api/likes/letter/${letter.id}`,
          method: 'DELETE',
        })
      } else {
        // 点赞
        await Network.request({
          url: `/api/likes/letter/${letter.id}`,
          method: 'POST',
        })
      }
      
      // 更新本地状态
      setLetters(prev => prev.map(l => {
        if (l.id === letter.id) {
          return {
            ...l,
            is_liked: !l.is_liked,
            likes_count: l.is_liked ? l.likes_count - 1 : l.likes_count + 1
          }
        }
        return l
      }))
    } catch (error) {
      console.error('点赞操作失败:', error)
      Taro.showToast({ title: '操作失败', icon: 'error' })
    }
  }

  // 打开评论弹窗
  const handleOpenComment = async (letter: Letter) => {
    setCommentLetter(letter)
    setNewComment('')
    
    // 加载评论列表
    try {
      const res = await Network.request({
        url: `/api/comments/letter/${letter.id}`,
        method: 'GET',
      })
      console.log('评论列表响应:', res.data)
      
      if (res.data?.code === 0 && res.data?.data) {
        setLetterComments(res.data.data)
      } else {
        setLetterComments([])
      }
    } catch (error) {
      console.error('加载评论失败:', error)
      setLetterComments([])
    }
  }

  // 关闭评论弹窗
  const handleCloseComment = () => {
    setCommentLetter(null)
    setLetterComments([])
    setNewComment('')
  }

  // 提交评论
  const handleSubmitComment = async () => {
    if (!newComment.trim() || !commentLetter) return
    
    try {
      const res = await Network.request({
        url: '/api/comments',
        method: 'POST',
        data: {
          letter_id: commentLetter.id,
          content: newComment.trim(),
        },
      })
      console.log('发表评论响应:', res.data)
      
      if (res.data?.code === 0 && res.data?.data) {
        // 添加新评论到列表
        setLetterComments(prev => [...prev, res.data.data])
        
        // 更新信件的评论数
        setLetters(prev => prev.map(l => {
          if (l.id === commentLetter.id) {
            return {
              ...l,
              comments_count: l.comments_count + 1
            }
          }
          return l
        }))
        
        setNewComment('')
        Taro.showToast({ title: '评论成功', icon: 'success' })
      }
    } catch (error) {
      console.error('发表评论失败:', error)
      Taro.showToast({ title: '评论失败', icon: 'error' })
    }
  }

  // 跳转到写信页
  const handleWriteLetter = () => {
    Taro.navigateTo({ url: '/pages/write/index' })
  }

  // 转发信件到朋友圈
  const handleShare = (letter: Letter) => {
    // 设置当前分享的信件
    setShareLetter(letter)
    
    // 微信小程序分享到朋友圈
    Taro.showShareMenu({
      withShareTicket: true,
      menus: ['shareAppMessage', 'shareTimeline']
    } as any)
    
    // 提示用户点击右上角分享
    Taro.showModal({
      title: '分享信件',
      content: '点击右上角「...」按钮，可分享给好友或转发到朋友圈',
      showCancel: false,
      confirmText: '知道了'
    })
  }

  return (
    <View className="min-h-screen bg-background pb-16">
      {/* 搜索入口 */}
      <View className="px-4 pt-4 pb-3">
        <View 
          className="bg-card rounded-xl px-4 py-3 shadow-card flex items-center gap-3 active:opacity-80"
          onClick={() => Taro.navigateTo({ url: '/pages/wall/search' })}
        >
          <Search size={18} color="#B8643A" className="text-muted-foreground" />
          <Text className="text-sm text-muted-foreground">搜索信件、关键词...</Text>
        </View>
      </View>

      {/* 分类标签 */}
      <ScrollView scrollX className="px-4 pb-3 whitespace-nowrap">
        <View className="flex gap-2 inline-flex">
          {recipientTypes.map(type => (
            <View
              key={type.key}
              className={`px-3 py-2 rounded-full text-xs font-medium flex-shrink-0 ${
                activeFilter === type.key
                  ? 'bg-primary text-white'
                  : 'bg-muted text-muted-foreground'
              }`}
              onClick={() => setActiveFilter(type.key)}
            >
              {type.label}
            </View>
          ))}
        </View>
      </ScrollView>

      {/* 热门标签 */}
      <View className="px-4 pb-3">
        <View className="flex items-center gap-2 flex-wrap">
          <Flame size={14} color="#B8643A" className="text-primary" />
          {hotTags.map(tag => (
            <View
              key={tag}
              className="px-2 py-1 bg-primary-container rounded-full text-xs text-primary"
            >
              #{tag}
            </View>
          ))}
        </View>
      </View>

      {/* 信件流 */}
      <View className="px-4 space-y-3">
        {filteredLetters.map(letter => {
          const IconComponent = getRecipientIcon(letter.recipient_type)
          const colors = getRecipientColor(letter.recipient_type)
          return (
            <View
              key={letter.id}
              className="bg-card rounded-2xl p-4 shadow-card"
            >
              {/* 头部 */}
              <View className="flex items-center justify-between mb-3">
                <View className={`px-2 py-1 ${colors.bgColor} rounded-full flex items-center gap-1`}>
                  <IconComponent size={12} color={colors.iconColor} />
                  <Text className={`text-xs ${colors.color}`}>{getRecipientLabel(letter.recipient_type)}</Text>
                </View>
                <Text className="text-xs text-muted-foreground">{formatTime(letter.created_at)}</Text>
              </View>

              {/* 内容 */}
              <Text className="text-sm text-foreground leading-relaxed mb-3 line-clamp-4">
                {letter.content}
              </Text>

              {/* 图片 */}
              {letter.images && letter.images.length > 0 && (
                <View className="mb-3 rounded-xl overflow-hidden">
                  <Image 
                    src={letter.images[0]} 
                    className="w-full h-40 object-cover"
                    mode="aspectFill"
                  />
                </View>
              )}

              {/* 情绪标签 */}
              {letter.emotion_tags && letter.emotion_tags.length > 0 && (
                <View className="flex gap-1 mb-3">
                  {letter.emotion_tags.map((tag, index) => (
                    <View key={index} className="px-2 py-1 bg-primary-container rounded-full">
                      <Text className="text-xs text-primary">#{tag}</Text>
                    </View>
                  ))}
                </View>
              )}

              {/* 底部互动 */}
              <View className="flex items-center justify-between pt-2 border-t border-border">
                <View className="flex items-center gap-4">
                  {/* 点赞按钮 */}
                  <View 
                    className="flex items-center gap-1 active:opacity-60"
                    onClick={() => handleLike(letter)}
                  >
                    <Heart 
                      size={16} 
                      color={letter.is_liked ? '#E11D48' : '#6B5E4D'} 
                      className={letter.is_liked ? 'text-error fill-current' : 'text-muted-foreground'}
                    />
                    <Text className={`text-xs ${letter.is_liked ? 'text-error' : 'text-muted-foreground'}`}>
                      {letter.likes_count}
                    </Text>
                  </View>
                  
                  {/* 评论按钮 */}
                  <View 
                    className="flex items-center gap-1 active:opacity-60"
                    onClick={() => handleOpenComment(letter)}
                  >
                    <MessageSquare size={16} color="#B8643A" className="text-muted-foreground" />
                    <Text className="text-xs text-muted-foreground">{letter.comments_count}</Text>
                  </View>
                  
                  {/* 转发按钮 */}
                  <View 
                    className="flex items-center gap-1 active:opacity-60"
                    onClick={() => handleShare(letter)}
                  >
                    <Share2 size={16} color="#B8643A" className="text-muted-foreground" />
                    <Text className="text-xs text-muted-foreground">转发</Text>
                  </View>
                </View>
                <Button
                  size="sm"
                  className="bg-primary text-white px-3 py-1 rounded-full text-xs"
                  onClick={handleWriteLetter}
                >
                  我也想写
                </Button>
              </View>
            </View>
          )
        })}
      </View>

      {/* 评论弹窗 */}
      {commentLetter && (
        <View 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end"
          onClick={handleCloseComment}
        >
          <View 
            className="w-full bg-surface rounded-t-3xl p-4 max-h-96"
            onClick={e => e.stopPropagation()}
          >
            {/* 弹窗头部 */}
            <View className="flex items-center justify-between mb-4">
              <Text className="text-lg font-semibold text-foreground">评论 ({commentLetter.comments_count})</Text>
              <View onClick={handleCloseComment} className="p-1">
                <X size={20} color="#6B5E4D" className="text-muted-foreground" />
              </View>
            </View>

            {/* 评论列表 */}
            <ScrollView scrollY className="max-h-40 mb-4">
              {letterComments.length > 0 ? (
                <View className="space-y-3">
                  {letterComments.map(comment => (
                    <View key={comment.id} className="flex gap-2">
                      <View className="w-6 h-6 rounded-full bg-muted flex items-center justify-center flex-shrink-0">
                        <Text className="text-xs text-muted-foreground">匿</Text>
                      </View>
                      <View className="flex-1">
                        <Text className="text-xs text-muted-foreground mb-1">{comment.anonymous_name}</Text>
                        <Text className="text-sm text-foreground">{comment.content}</Text>
                        <Text className="text-xs text-muted-foreground mt-1">{formatTime(comment.created_at)}</Text>
                      </View>
                    </View>
                  ))}
                </View>
              ) : (
                <View className="text-center py-4">
                  <Text className="text-sm text-muted-foreground">暂无评论，来说点什么吧~</Text>
                </View>
              )}
            </ScrollView>

            {/* 评论输入框 */}
            <View className="flex gap-2 items-center">
              <View className="flex-1 bg-muted rounded-full px-4 py-2">
                <Textarea
                  className="w-full text-sm bg-transparent"
                  placeholder="写下你的评论..."
                  value={newComment}
                  onInput={e => setNewComment(e.detail.value)}
                  maxlength={200}
                />
              </View>
              <Button
                size="sm"
                className="bg-primary text-primary-foreground rounded-full px-4"
                onClick={handleSubmitComment}
              >
                <Send size={16} color="#FFFFFF" />
              </Button>
            </View>
          </View>
        </View>
      )}

      {/* 底部提示 */}
      <View className="px-4 py-6 text-center">
        <Text className="text-xs text-muted-foreground">分享你的信，让更多人感受共鸣</Text>
      </View>
    </View>
  )
}

export default WallPage
