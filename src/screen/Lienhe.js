import { StyleSheet,View } from "react-native";
import React from "react";
import COLORS from "../../constants/colors";
import {
    Ionicons,
    FontAwesome,
   Entypo,
    FontAwesome6,
} from "react-native-vector-icons";
import {
    VStack,
    Text,
   
    HStack

} from "native-base";

const LienheScreen = () => {
    return (
        <VStack marginTop={20}  backgroundColor={"blue"}>

               <HStack p={4}  alignItems={"center"}>

               
                <Text fontSize="lg" fontWeight={"bold"} color={"secondary.700"}>TÊN ĐỘI THI: </Text>
                <Text fontSize="lg" fontWeight={"bold"} color={"primary.800"}>CÁ THÁT LÁT HẬU GIANG</Text>

                <Text fontSize="lg" fontWeight={"bold"} color={"primary.800"}></Text>
            </HStack>

            <HStack p={4}  alignItems={"center"} marginLeft={4}>

                <FontAwesome
                   
                    name="home"
                    size={30}
                    color={COLORS.primary}
                />
                <Text marginLeft={2} fontSize="lg" fontWeight={"bold"} color={"secondary.700"}>Đơn vị: </Text>
                <Text fontSize="lg" fontWeight={"bold"} color={"primary.800"}>TRƯỜNG THCS THUẬN AN</Text>

                <Text fontSize="lg" fontWeight={"bold"} color={"primary.800"}></Text>
            </HStack>


            <HStack p={4}  alignItems={"center"} marginLeft={4}>

                <Entypo
                   
                    name="address"
                    size={30}
                    color={COLORS.primary}
                />
                <Text marginLeft={2} fontSize="lg" fontWeight={"bold"} color={"secondary.700"}>Địa chỉ: </Text>
                <Text fontSize="lg" fontWeight={"bold"} color={"primary.800"}>P. LONG MỸ, TP. CẦN THƠ</Text>

            </HStack>

            <HStack p={4}  alignItems={"center"} marginLeft={4}>
                <Entypo
                  
                    name="old-phone"
                    size={30}
                    color={COLORS.primary}
                />
                <Text marginLeft={2} fontSize="lg" fontWeight={"bold"} color={"secondary.700"}>Số điện thoại: </Text>
                <Text fontSize="lg" fontWeight={"bold"} color={"primary.800"}>0969685563 </Text>

            </HStack>

        </VStack >
    );
};

export default LienheScreen;

const styles = StyleSheet.create({
    
    
});
