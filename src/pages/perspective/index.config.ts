export default typeof definePageConfig === 'function'
  ? definePageConfig({
      navigationBarTitleText: '视角切换',
      navigationBarBackgroundColor: '#EFE6D5',
      navigationBarTextStyle: 'black',
    })
  : {
      navigationBarTitleText: '视角切换',
      navigationBarBackgroundColor: '#EFE6D5',
      navigationBarTextStyle: 'black',
    }
