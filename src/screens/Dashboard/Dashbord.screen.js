import {View, Text} from 'react-native';
import React from 'react';
import Navbar from '../../common/components/Navbar/Navbar';

export default function DashbordScreen({ navigation }) {
  return (
    <>
      <Navbar title="Jay Gopal" navigation={navigation} />
      <View>
        <Text>DashbordScreen</Text>
      </View>
    </>
  );
}

