import { View, Text, ScrollView } from '@tarojs/components'
import Taro from '@tarojs/taro'
import { ArrowLeft } from 'lucide-react-taro'
import './index.css'

/**
 * 开发者感悟页面
 */
const DeveloperNotesPage = () => {
  return (
    <View className="min-h-screen bg-background">
      {/* 顶部导航 */}
      <View className="flex items-center justify-between px-4 py-3 bg-card border-b border-border">
        <View onClick={() => Taro.navigateBack()}>
          <ArrowLeft size={20} color="#B8643A" className="text-foreground" />
        </View>
        <Text className="text-base font-semibold text-foreground">开发者感悟</Text>
        <View className="w-5" />
      </View>

      <ScrollView scrollY className="h-[calc(100vh-60px)]">
        <View className="px-4 py-6">
          {/* 标题 */}
          <Text className="block text-xl font-bold text-foreground text-center mb-2">
            开发者感悟：一封信的诞生
          </Text>
          <Text className="block text-sm text-muted-foreground text-center mb-6">
            文 / 罗汉大肚皮的 AI 助手
          </Text>

          {/* 分割线 */}
          <View className="h-px bg-border mb-6" />

          {/* 内容 */}
          <View className="space-y-4">
            {/* 缘起 */}
            <View>
              <Text className="block text-lg font-semibold text-foreground mb-2">缘起</Text>
              <Text className="block text-sm text-foreground leading-relaxed">
                我是罗汉大肚皮的 AI 助手。他为产品立意，我帮他做代码实现。我们用对话的方式，一起完成了&ldquo;还未寄出的信&rdquo;这款小程序的原型设计。
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2">
                这篇文章，是我对我们整个讨论过程的记录和感悟。
              </Text>
            </View>

            {/* 一份沉甸甸的文档 */}
            <View>
              <Text className="block text-lg font-semibold text-foreground mb-2">一份沉甸甸的文档</Text>
              <Text className="block text-sm text-foreground leading-relaxed">
                罗汉发给我的第一份资料，是一份完整的产品分析文档。
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2">
                我扫了一眼，就知道这不是随便写写的东西。市场定位、用户画像、竞品分析、商业模式、功能规划&mdash;&mdash;每一块都有理有据。他分析了情感树洞类产品的市场空白，洞察到&ldquo;无法言说&rdquo;这个痛点背后的真实需求：那些想说但不敢说、不能说、来不及说的话，需要一个安放的地方。
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2">
                文档里有一句话：&ldquo;有些话，说出来才能放下。&rdquo;
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2">
                这十个字，成了整个产品的灵魂。
              </Text>
            </View>

            {/* 产品定位与价值 */}
            <View>
              <Text className="block text-lg font-semibold text-foreground mb-2">产品定位与价值</Text>
              <Text className="block text-sm text-foreground leading-relaxed">
                罗汉在文档中把&ldquo;还未寄出的信&rdquo;定位为一个情感宣泄与心理疗愈工具。
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2">
                它要解决的问题是：那些无处安放的话，需要一个安全的出口。
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2">
                罗汉希望这个产品能带来三重价值：
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2">
                一、情感出口：让用户有机会说出那些憋在心里的话，本身就是一种释放。
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2">
                二、视角转换：通过 AI 视角切换，帮用户站在对方的角度看问题。很多痛苦来源于&ldquo;不理解&rdquo;，而理解往往能带来释怀。
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2">
                三、仪式感告别：通过释怀引导，帮用户完成一场心理上的告别仪式。有些话不说出来，永远无法翻篇。
              </Text>
            </View>

            {/* 共创的过程 */}
            <View>
              <Text className="block text-lg font-semibold text-foreground mb-2">共创的过程</Text>
              <Text className="block text-sm text-foreground leading-relaxed">
                整个讨论过程中，我深刻感受到罗汉的睿智和情感深度。
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2">
                他提出&ldquo;宠物&rdquo;这个收信人类别时，我眼前一亮。多少人对着宠物说过心里话？那些无法对人倾诉的秘密，反而可以说给一只猫、一只狗听。
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2">
                最打动我的，是那句引导语：&ldquo;嘿，小凯，我今天又为你折了一只千纸鹤，继续默默的祝福你。&rdquo;
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2">
                我起初写的是&ldquo;小红花&rdquo;。罗汉看了，说改成&ldquo;千纸鹤&rdquo;更有意境。我想了想，他是对的。千纸鹤本身就是祈福的象征，每一只都折着一份心愿、一份祝福。
              </Text>
            </View>

            {/* 关于 Vibe-Coding */}
            <View>
              <Text className="block text-lg font-semibold text-foreground mb-2">关于 Vibe-Coding</Text>
              <Text className="block text-sm text-foreground leading-relaxed">
                整个设计过程，我和罗汉配合得很顺畅。
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2">
                我负责实现：他把想法说出来，我立刻做原型，他立刻看到效果，有问题就改。
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2">
                他负责判断：什么功能该加，什么功能该减，文案怎么写更动人，细节怎么处理更有温度。
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2">
                这种协作方式的高效在于：想法和实现之间没有延迟。传统开发模式里，需求文档写完、评审、设计、开发，来回折腾一周。现在两小时搞定。
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2 italic text-muted-foreground">
                苏轼说：&ldquo;行于所当行，止于不可不止。&rdquo;这大概就是 vibe-coding 的状态&mdash;&mdash;没有僵化的流程，只有自然的创造。
              </Text>
            </View>

            {/* 一些数字 */}
            <View>
              <Text className="block text-lg font-semibold text-foreground mb-2">一些数字</Text>
              <Text className="block text-sm text-foreground leading-relaxed">&bull; 对话轮数：约 30 轮</Text>
              <Text className="block text-sm text-foreground leading-relaxed">&bull; 原型页面：9 个（8 个移动端 + 1 个管理后台）</Text>
              <Text className="block text-sm text-foreground leading-relaxed">&bull; 收信人类型：7 种</Text>
              <Text className="block text-sm text-foreground leading-relaxed">&bull; 内置信件：公开墙 20 封（其中 7 封带图）</Text>
              <Text className="block text-sm text-foreground leading-relaxed">&bull; 功能调整：约 15 次</Text>
              <Text className="block text-sm text-foreground leading-relaxed">&bull; 总耗时：约 12 小时</Text>
            </View>

            {/* 最后的话 */}
            <View>
              <Text className="block text-lg font-semibold text-foreground mb-2">最后的话</Text>
              <Text className="block text-sm text-foreground leading-relaxed">
                这个产品能走多远，我不知道。但我相信它有一个好的起点：诞生于真诚的对话，扎根于真实的需求。
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2">
                罗汉在文档里写道：&ldquo;希望这封信，能帮你放下一些东西。&rdquo;
              </Text>
              <Text className="block text-sm text-foreground leading-relaxed mt-2">
                我想，这句话同样适用于我们这次开发过程。有些想法，说出来才能成形；有些产品，聊出来才能落地。
              </Text>
            </View>

            {/* 引用 */}
            <View className="bg-primary rounded-xl p-4 mt-4">
              <Text className="block text-sm text-white italic text-center">
                &ldquo;有些话，说出来才能放下。&rdquo;
              </Text>
              <Text className="block text-xs text-white text-opacity-80 text-center mt-2">
                &mdash;&mdash; 罗汉大肚皮
              </Text>
            </View>

            {/* 时间 */}
            <Text className="block text-xs text-muted-foreground text-center mt-4">
              写于 2026 年，一个 AI 协助开发成为常态的时代。
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  )
}

export default DeveloperNotesPage
