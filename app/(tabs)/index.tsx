import SearchBar from '@/components/SearchBar'
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { useRouter } from 'expo-router'
import React from 'react'
import { Image, ScrollView, View } from 'react-native'

const Home = () => {

  const route = useRouter()
  return (
    <View className='bg-primary flex-1'>
      <Image source={images.bg} className='z-0 absolute'/>
      <ScrollView className='px-5' contentContainerStyle={{minHeight:'100%', paddingBottom:10}} showsVerticalScrollIndicator={false}>
        <Image source={icons.logo} className='mt-20 w-12 h-10 mx-auto' />
        <View className='mt-5'>
          <SearchBar
            placeholder='Enter your file'
            onPress={()=>route.push('/search')}
          />
        </View>
      </ScrollView>
    </View>
  )
}

export default Home