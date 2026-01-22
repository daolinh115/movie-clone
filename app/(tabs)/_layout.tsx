import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { AppColors } from '@/constants/Style'
import { Tabs } from 'expo-router'
import React from 'react'
import { Image, ImageBackground, ImageSourcePropType, Text, View } from 'react-native'

interface props{
    focused: boolean,
    icon: ImageSourcePropType,
    title: string
}

const TabIcon = ({focused, icon, title}: props)=>{
    if(focused){
        return(
            <View className='h-[52px] min-w-[112px] justify-center items-center'>
                <ImageBackground
                    source={images.highlight}
                    className='h-full w-full justify-center items-center px-5'
                    imageStyle={{borderRadius:26}}
                    resizeMode='stretch'
                >
                    <Image source={icon} alt='Icon' width={5} height={5} tintColor={AppColors.tinColorActive} className='size-5' />
                    <Text
                     numberOfLines={1}
                     className='text-base font-semibold text-center'
                    >
                        {title}
                    </Text>
                </ImageBackground>
            </View>
        )
    }return(
        <View className='items-center justify-center'>
            <Image source={icon} alt='Icon' width={5} height={5} tintColor={AppColors.tinColorInactivie} className='size-5' />
        </View>
    )
}

const tablayout = () => {
  return (
    <Tabs
        screenOptions={{
            tabBarShowLabel:false,
            tabBarIconStyle:{
                width:'100%',
                height:'100%',
                alignContent:'center',
                justifyContent:'center'
            },
            tabBarItemStyle:{
                height:52,
                alignContent:'center',
                justifyContent: 'center'
            },
            tabBarStyle:{
                height:52,
                borderRadius:26,
                marginHorizontal:15,
                marginBottom:36,
                backgroundColor:AppColors.tabBg,
                overflow:'hidden',
                elevation:0,
                position:'absolute',
                borderTopWidth:0
            }

        }}
    >
        <Tabs.Screen
            name='index'
            options={{
                headerShown:false,
                title: "Home",
                tabBarIcon:({focused})=>(
                    <TabIcon
                        focused={focused}
                        icon = {icons.home}
                        title = "Home"
                    />
                )
            }}
        />       
         <Tabs.Screen
            name='profile'
            options={{
                headerShown:false,
                title: "Profile",
                tabBarIcon:({focused})=>(
                    <TabIcon
                        focused={focused}
                        icon = {icons.person}
                        title = "Profile"
                    />
                )
            }}
        />
         <Tabs.Screen
            name='saved'
            options={{
                headerShown:false,
                title: "Save",
                tabBarIcon:({focused})=>(
                    <TabIcon
                        focused={focused}
                        icon = {icons.save}
                        title = "Save"
                    />
                )
            }}
        />
         <Tabs.Screen
            name='search'
            options={{
                headerShown:false,
                title: "Search",
                tabBarIcon:({focused})=>(
                    <TabIcon
                        focused={focused}
                        icon = {icons.search}
                        title = "Search"
                    />
                )
            }}
        />
        
        

    </Tabs>
  )
}

export default tablayout