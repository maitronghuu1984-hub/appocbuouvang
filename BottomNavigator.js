import { View, Text } from 'react-native'
import React from 'react'
import { extendTheme, Box, HStack, Pressable, Center, Icon, NativeBaseProvider } from "native-base";
import { MaterialCommunityIcons, MaterialIcons } from "react-native-vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as Linking from "expo-linking";

export default function BottomNavigator() {
  const navigation = useNavigation();

  const [selected, setSelected] = React.useState(1);
  return <NativeBaseProvider>
    <Box borderRadius={10} flex={1} bg="#0891b2" safeAreaTop width="100%" alignSelf="center">

      <HStack bg="gray.200" width="100%" alignItems="center" safeAreaBottom shadow={6}>
        <Pressable cursor="pointer" opacity={selected === 0 ? 1 : 0.5} py="3" flex={1} onPress={() => { setSelected(0); navigation.navigate('Home') }}>
          <Center>
            <Icon mb="1" as={<MaterialCommunityIcons name={selected === 0 ? 'home' : 'home-outline'} />} color="success.700" size="2xl" />
            <Text color="success.700" fontWeight={"bold"} fontSize="15">
              Home
            </Text>
          </Center>
        </Pressable>
        <Pressable cursor="pointer" opacity={selected === 1 ? 1 : 0.5} py="2" flex={1} onPress={() => { setSelected(1); Linking.openURL(
                          "https://khuyennongnghean.com.vn/index.php/trong-trot/mot-so-bien-phap-phong-tru-oc-buou-vang-hai-lua-910.html"
                        ) }}>
          <Center>
            <Icon mb="1" as={<MaterialCommunityIcons name="sprinkler-variant" />} color="success.700" size="2xl" />
            <Text color="success.700" fontWeight={"bold"} fontSize="15">
              Phương pháp
            </Text>
          </Center>
        </Pressable>
        {/* <Pressable cursor="pointer" opacity={selected === 2 ? 1 : 0.6} py="2" flex={1} onPress={() => { setSelected(2); navigation.navigate('History') }}>
          <Center>
            <Icon mb="1" as={<MaterialIcons name="history" />} color="success.700" size="2xl" />
            <Text color="success.700" fontWeight={"bold"} fontSize="15">
              Lịch sử
            </Text>
          </Center>
        </Pressable> */}
        <Pressable cursor="pointer" opacity={selected === 3 ? 1 : 0.5} py="2" flex={1} onPress={() => {setSelected(3);navigation.navigate('Lienhe') }}>
          <Center>
            <Icon mb="1" as={<MaterialCommunityIcons name="account-outline" />} color="success.700" size="2xl" />
            <Text color="success.700" fontWeight={"bold"} fontSize="15">
              Liên hệ
            </Text>
          </Center>
        </Pressable>
      </HStack>
    </Box>
  </NativeBaseProvider>;
}