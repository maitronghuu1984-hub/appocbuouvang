import MapView, { PROVIDER_GOOGLE, Marker, Callout } from "react-native-maps";
import { Dimensions } from "react-native";
import { View, StyleSheet, Linking } from "react-native";
import { fDatabase } from "../firebase";
import { onValue, ref, update } from "firebase/database";
import { Fab, VStack, Image, Text, Link } from "native-base";
import { useEffect, useState } from "react";
import { format } from "date-fns";
import { Ionicons } from "react-native-vector-icons";

const DEFAULT_LOCATION = {
  // lat: 9.661340,
  // long: 105.524829,
  lat: 9.661340,
  long: 105.524829,
};

const randomIntFromInterval = (min, max) => {
  // min and max included
  return Math.floor(Math.random() * (max - min + 1) + min);
};

export const MapScreen = () => {
  const [data, setData] = useState([]);
  const { width, height } = Dimensions.get("screen");
  const [errors, setErrors] = useState([]);



  useEffect(() => {
    const dataRef = ref(fDatabase, `datadrone`);

    onValue(dataRef, (snapshot) => {
      const data = snapshot.val();
      const keys = Object.keys(data);

      setData(
        keys.slice(keys.length - 15, keys.length).map((key) => {
          const value = data[key];

          return {
            time: format(new Date(key * 1000), "dd/MM/yyyy: hh:mm:ss"),
            // Date: format(new Date(key), "dd/mm/yyyy"),
            ...data[key],
          };
        })
      );
    });
  }, []);



  const renderMarkers = () => {

    return data.map((item) => {

      return (
        <Marker
          key={item.time}
          coordinate={{
            latitude: item?.lat ?? DEFAULT_LOCATION.lat,
            longitude: item?.long ?? DEFAULT_LOCATION.long,
          }}
          title={item.time}

          description={`Vĩ độ: ${(item?.lat ?? 0).toFixed(2)},Kinh độ: ${(item?.long ?? 0).toFixed(2)}`}
        >
          {/* <Ionicons
              name="pin-sharp"
              size={50}
              color={`hsl(${(item?.ph ?? 0) * 17}, 100%, 50%)`}
            /> */}
          <Image
            alt="Snail marker"
            source={require("../assets/images/iconoc.png")}
            style={{ width: 30, height: 30 }}
            resizeMode="contain"
          />
        </Marker>
      );
    });

  };

  return (
    <VStack>

      <MapView
        provider={PROVIDER_GOOGLE}
        style={{
          width,
          height,
        }}
        initialRegion={{
          latitude: data[0]?.lat ?? DEFAULT_LOCATION.lat,
          longitude: data[0]?.long ?? DEFAULT_LOCATION.long,
          latitudeDelta: 0.015,
          longitudeDelta: 0.015,
        }}
      >
        {renderMarkers()}


      </MapView>


    </VStack>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },

});



