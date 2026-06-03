export default typeof definePageConfig === 'function'
  ? definePageConfig({
      navigationBarTitleText: '写信',
      navigationBarBackgroundColor: '#EFE6D5',
      navigationBarTextStyle: 'black',
    })
  : {
      navigationBarTitleText: '写信',
      navigationBarBackgroundColor: '#EFE6D5',
      navigationBarTextStyle: 'black',
    }
