import React from 'react';
import { Pressable, Text, Image, View, StyleSheet, TouchableOpacity } from 'react-native';

const press = () => {
  function handlePress() {
    console.log('pressable clicked');
  }

  return (
    <TouchableOpacity style={styles.button} onPress={handlePress}>
      <View style={styles.container}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
          style={styles.image}
        />

        <View style={styles.textContainer}>
          <Text style={styles.name}>Mayank</Text>
          <Text style={styles.subtitle}>View Profile</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    padding: 15,
    margin: 20,
    elevation: 4,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  image: {
    width: 55,
    height: 55,
    borderRadius: 28,
    marginRight: 15,
  },
  textContainer: {
    flexDirection: 'column',
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#DBEAFE',
    marginTop: 4,
  },
});

export default press;
