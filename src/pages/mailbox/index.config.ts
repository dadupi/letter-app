export default typeof definePageConfig === 'function'
  ? definePageConfig({
      navigationBarTitleText: '信箱',
      navigationBarBackgroundColor: '#EFE6D5',
      navigationBarTextStyle: 'black',
    })
  : {
      navigationBarTitleText: '信箱',
      navigationBarBackgroundColor: '#EFE6D5',
      navigationBarTextStyle: 'black',
    }
