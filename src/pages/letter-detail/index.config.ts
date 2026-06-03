export default typeof definePageConfig === 'function'
  ? definePageConfig({
      navigationBarTitleText: '信件详情',
      navigationBarBackgroundColor: '#EFE6D5',
      navigationBarTextStyle: 'black',
    })
  : {
      navigationBarTitleText: '信件详情',
      navigationBarBackgroundColor: '#EFE6D5',
      navigationBarTextStyle: 'black',
    }
