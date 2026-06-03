export default defineAppConfig({
  pages: [
    'pages/index/index',
    'pages/mailbox/index',
    'pages/wall/index',
    'pages/profile/index',
    'pages/write/index',
    'pages/letter-detail/index',
    'pages/perspective/index',
    'pages/healing/index',
    'pages/developer-notes/index'
  ],
  window: {
    backgroundTextStyle: 'light',
    navigationBarBackgroundColor: '#EFE6D5',
    navigationBarTitleText: '还未寄出的信',
    navigationBarTextStyle: 'black'
  },
  tabBar: {
    color: '#6B5E4D',
    selectedColor: '#B8643A',
    backgroundColor: '#FFF8EA',
    borderStyle: 'white',
    list: [
      {
        pagePath: 'pages/index/index',
        text: '首页',
        iconPath: './assets/tabbar/home.png',
        selectedIconPath: './assets/tabbar/home-active.png'
      },
      {
        pagePath: 'pages/mailbox/index',
        text: '信箱',
        iconPath: './assets/tabbar/mail.png',
        selectedIconPath: './assets/tabbar/mail-active.png'
      },
      {
        pagePath: 'pages/wall/index',
        text: '公开墙',
        iconPath: './assets/tabbar/wall.png',
        selectedIconPath: './assets/tabbar/wall-active.png'
      },
      {
        pagePath: 'pages/profile/index',
        text: '我的',
        iconPath: './assets/tabbar/user.png',
        selectedIconPath: './assets/tabbar/user-active.png'
      }
    ]
  }
})
