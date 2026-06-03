export default typeof definePageConfig === 'function'
  ? definePageConfig({
      navigationBarTitleText: '开发者感悟',
      navigationBarBackgroundColor: '#EFE6D5',
      navigationBarTextStyle: 'black',
    })
  : {
      navigationBarTitleText: '开发者感悟',
      navigationBarBackgroundColor: '#EFE6D5',
      navigationBarTextStyle: 'black',
    }
