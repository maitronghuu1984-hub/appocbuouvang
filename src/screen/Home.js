import { useNavigation } from "@react-navigation/native";
import { StatusBar } from 'react-native';
import {
  VStack,
  Text,
  Image,
  ScrollView,
  HStack,
  Pressable,
  Center,

} from "native-base";
import { AntDesign, Entypo, Ionicons, Foundation } from "react-native-vector-icons";
import * as Linking from "expo-linking";
import BottomNavigator from "../../BottomNavigator";


export const HomeScreen = () => {
  const navigation = useNavigation();


  return (


    <VStack space={7} backgroundColor={"blue"}>

      <StatusBar translucent backgroundColor="#0891b2" />
      <VStack p={4} space={4}>
        <Text textAlign="center" fontSize="2xl" fontWeight={"bold"} color={"primary.800"} >
          ỐC BƯƠU VÀNG
        </Text>

        <Center>
          <Image
            source={require("../assets/images/background.jpg")}
            alt="Home Image"
            width={400}   // có thể chỉnh chiều rộng cụ thể để ảnh không chiếm full
            height={350}
            borderRadius={20}
          />
        </Center>

        <ScrollView>
          <VStack alignItems={"stretch"} space={4} >
            <MenuItem
              icon={<Entypo name="video-camera" size={50} color={"#07971fff"} />}
              title={"NHẬN DIỆN"}
              description={
                "Phát hiện ốc và trứng ốc."
              }
              onPress={() =>
                Linking.openURL(
                  "http://192.168.71.91:5000/"
                )
              }
            />

            <MenuItem
              icon={<Foundation name="map" size={50} color={"#1ebcd8ff"} />}
              onPress={() => navigation.navigate("Map")}
              title={"  BẢN ĐỒ"}
              description={
                "  Vị trí của ốc và trứng ốc."
              }
            />


            <MenuItem
              icon={
                <Ionicons
                  name="warning"
                  size={50}
                  color={"#f11414ff"}
                />
              }
              onPress={() =>
                navigation.navigate("Heatmap")
              }
              title={"CẢNH BÁO"}
              description={"Mật độ của ốc và trứng ốc."}
            />

            <BottomNavigator></BottomNavigator>
          </VStack>


        </ScrollView>
      </VStack>
    </VStack>
  );
};

const MenuItem = ({ title, description, icon, onPress }) => (
  <Pressable
    backgroundColor={"white"}
    _pressed={{
      backgroundColor: "gray.200",
    }}
    rounded={10}
    onPress={onPress}
  >
    <HStack p={4} space={4} alignItems={"center"}>
      {icon}

      <VStack flexGrow={1} width={"2"}>

        <Text color={"#ea580c"} fontSize="lg" fontWeight={"bold"} >
          {title}
        </Text>
        <Text fontSize="lg">{description}</Text>
      </VStack>
    </HStack>
  </Pressable>
);
