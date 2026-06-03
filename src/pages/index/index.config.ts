export default typeof definePageConfig === 'function'
  ? definePageConfig({
      navigationBarTitleText: '还未寄出的信',
      navigationBarBackgroundColor: '#EFE6D5',
      navigationBarTextStyle: 'black',
    })
  : {
      navigationBarTitleText: '还未寄出的信',
      navigationBarBackgroundColor: '#EFE6D5',
      navigationBarTextStyle: 'black',
    }
