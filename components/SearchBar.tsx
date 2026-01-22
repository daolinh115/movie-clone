import { icons } from '@/constants/icons'
import { AppColors } from '@/constants/Style'
import React from 'react'
import { Image, TextInput, View } from 'react-native'

interface props{
  onPress?:()=>void,
  placeholder: string
}

const SearchBar = ({onPress, placeholder}:props) => {
  return (
    <View className='flex flex-row justify-center items-center gap-2 px-4 py-1 border border-white rounded-2xl bg-transparent'>
      <Image source={icons.search} className='size-5' resizeMode='contain' tintColor={AppColors.tinColorInactivie}/>
      <TextInput
        placeholderTextColor={AppColors.textColor}
        onPress={onPress}
        placeholder={placeholder}
        className='flex-1'
      />
    </View>
  )
}

export default SearchBar