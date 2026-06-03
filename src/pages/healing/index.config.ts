export default typeof definePageConfig === 'function'
  ? definePageConfig({
      navigationBarTitleText: '释怀引导',
      navigationBarBackgroundColor: '#EFE6D5',
      navigationBarTextStyle: 'black',
    })
  : {
      navigationBarTitleText: '释怀引导',
      navigationBarBackgroundColor: '#EFE6D5',
      navigationBarTextStyle: 'black',
    }
