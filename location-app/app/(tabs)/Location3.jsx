// import React, { useEffect, useState , useRef } from "react";
import { StyleSheet, Text, View, Button } from "react-native";
// import * as Location from "expo-location";
// import MapView from "react-native-maps"

// export default function LocationScreen() {
//   const [locationPermission, setLocationPermission] = useState(null);
//   const [location, setLocation] = useState(null);
//   const [geocode, setGeocode] = useState(null);
//   const [coords, setCoords] = useState(null);
//   const [address, setAddress] = useState("sanidhya, choksinagar, gondal");

//   const subscription = useRef(null);

//   async function handlePermission() {
//     try {
//       const permission =
//         await Location.requestForegroundPermissionsAsync();
//       setLocationPermission(permission);
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   useEffect(() => {
//     handlePermission();
//   }, []);

//   async function getLocation() {
//     try {
//       const current = await Location.getCurrentPositionAsync({});
//       setLocation(current);
//       console.log(current);
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   async function addressToCoords() {
//     try {
//       if(!address.trim()){
//         return;
//       }
        
//         const res = await Location.geocodeAsync(address);

//       if(res.length > 0){
//         setCoords(res[0]);
//         console.log(coords);
//       }
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   async function getLastLocation() {
//     try {
//       await handlePermission();

//       const lastLocation = await Location.getLastKnownPositionAsync();

//       setLocation(lastLocation);
//       console.log(lastLocation);
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   async function convertGeocode() {
//     try {
//       await handlePermission();

//       const geocode = await Location.reverseGeocodeAsync({
//         latitude : location.coords.latitude,
//         longitude : location.coords.longitude,
//       });

//       setGeocode(geocode);
//       console.log(geocode);
//     } catch (error) {
//       console.log(error);
//     }
//   }

//   async function liveLocationTracking() {
//   try {
//     await handlePermission();

//     subscription.current = await Location.watchPositionAsync(
//   {
//     accuracy: Location.Accuracy.High,
//     timeInterval: 1000,
//     distanceInterval: 0,
//   },
//   (newLocation) => {
//     setLocation(newLocation);
//     console.log(newLocation);
//   }
// );
//   } catch (error) {
//     console.log(error);
//   }
// }

//   function stopLiveTracking() {
//   if (subscription.current) {
//     subscription.current.remove();
//     subscription.current = null;
//     console.log("Tracking stopped");
//   }
// }

//   if (!locationPermission) {
//     return <View />;
//   }

//   if (!locationPermission.granted) {
//     return (
//       <View style={styles.container}>
//         <Button title="Allow Location Permission" onPress={handlePermission} />
//       </View>
//     );
//   }

//   return (
//     <View style={styles.container}>

//     {location && (
//   <MapView
//     style={{ height: 300, width: "100%" }}
//     initialRegion={{
//       latitude: location.coords.latitude,
//       longitude: location.coords.longitude,
//       latitudeDelta: 0.01,
//       longitudeDelta: 0.01,
//     }}
//   />
// )}

//       <Button title="Get Location" onPress={getLocation} />
//       <Button title="Get Last Known Location" onPress={getLastLocation} />
//       <Button title="Start Tracking" onPress={liveLocationTracking} />
//       <Button title="Stop Tracking" onPress={stopLiveTracking} />
//       <Button title="convert into address" onPress={convertGeocode} />
//       <Button title="address into coords" onPress={addressToCoords} />

//       {location && (
//         <View style={{ marginTop: 20 }}>
//           <Text>Latitude: {location.coords.latitude}</Text>
//           <Text>Longitude: {location.coords.longitude}</Text>
//           <Text>Accuracy: {location.coords.accuracy}</Text>
//           <Text>Altitude: {location.coords.altitude}</Text>
//           <Text>Speed: {location.coords.speed}</Text>
//           <Text>Heading: {location.coords.heading}</Text>
//         </View>
//       )}
//       {coords && (
//         <View style={{ marginTop: 20 ,color:"black"}}>
//           <Text>latitude : {coords.latitude}</Text>
//           <Text>longitude : {coords.longitude}</Text>
//         </View>
//       )}
//       {
//   geocode && (
//     <View style={{ marginTop: 20 ,color:"black"}}>
//       <Text>Street: {geocode[0].street}</Text>
//       <Text>Street No: {geocode[0].streetNumber}</Text>
//       <Text>City: {geocode[0].city}</Text>
//       <Text>District: {geocode[0].district}</Text>
//       <Text>Region: {geocode[0].region}</Text>
//       <Text>Country: {geocode[0].country}</Text>
//       <Text>Pincode: {geocode[0].postalCode}</Text>
//     </View>
//   )
// }
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     padding: 20,
//     gap: 10,
//     backgroundColor:"white"
//   },
// });

export default function Location3(){
  return(
    <View>
      <Text>Location Screen</Text>
    </View>
  )
}