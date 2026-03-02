import React,{useMemo} from 'react';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { fontSizes,fontWeights } from '../../../utils/fonts';
import { colors } from '../../../utils/colors';
import { scaleFont } from '../../functions/responsive';

const Tab = createMaterialTopTabNavigator();

const CommonTabs = ({ screens }) => {
  const screenOptions = useMemo(
    () => ({
      tabBarLabelStyle: {
        fontSize: scaleFont(fontSizes?.TEXT_13),
        fontWeight: fontWeights?.SEMIBOLD,
      },
      tabBarIndicatorStyle: { backgroundColor: colors?.appColor },
      tabBarStyle: { backgroundColor: colors?.white },
      tabBarPressColor: colors?.appColor,
      tabBarPressOpacity: 0.2,
      lazy: true, // Lazy load inactive screens only for first time 
    }),
    []
  );

  return (
    <Tab.Navigator screenOptions={screenOptions}>
      {screens.map((screen, index) => (
        <Tab.Screen
          key={index}
          name={screen?.name}
          component={screen?.component}
          options={{ tabBarLabel: screen?.label }}
        />
      ))}
    </Tab.Navigator>
  );
};

export default React.memo(CommonTabs);
