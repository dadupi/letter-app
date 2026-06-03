export default typeof definePageConfig === 'function'
  ? definePageConfig({
      navigationBarTitleText: '公开墙',
      navigationBarBackgroundColor: '#EFE6D5',
      navigationBarTextStyle: 'black',
      enableShareTimeline: true,
      enableShareAppMessage: true,
    })
  : {
      navigationBarTitleText: '公开墙',
      navigationBarBackgroundColor: '#EFE6D5',
      navigationBarTextStyle: 'black',
      enableShareTimeline: true,
      enableShareAppMessage: true,
    }
