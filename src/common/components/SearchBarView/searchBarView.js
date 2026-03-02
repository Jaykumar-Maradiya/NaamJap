// import React from "react";
// import { View, TextInput, Platform, Image, TouchableOpacity } from "react-native";
// import { Picker } from "@react-native-picker/picker";
// import styles from "./searchBarView.styles";
// import { colors } from "../../../utils/colors";
// import { constant } from "../../appConstant/constant";
// import { icons } from "../../../utils/icons";

// const SearchBarView = ({ searchQuery, setSearchQuery, searchField, setSearchField, fieldOptions }) => {

//   return (
//     <View style={styles.container}>
//       <View style={styles.pickerView}>
//         <Picker
//           selectedValue={searchField || 'all'}
//           onValueChange={(value) => setSearchField(value)}
//           style={styles.picker}
//           dropdownIconColor={colors?.white}
//           mode={Platform.OS === 'android' ? 'dropdown' : 'dialog'}
//           numberOfLines={2}
//         >
//           {fieldOptions?.map((option) => (
//             <Picker.Item
//               key={option.value}
//               label={option.label}
//               value={option.value}
//               style={styles.item}
//             />
//           ))}
//         </Picker>
//       </View>
//       <View style={styles.searchInputContainer}>
//         <Image source={icons?.searchIcon} style={styles.searchIcon} />
//         <TextInput
//           style={styles.searchBar}
//           placeholder={constant?.searchAnything}
//           value={searchQuery}
//           onChangeText={setSearchQuery}
//           placeholderTextColor={colors?.secondary}
//         />
//         {searchQuery ? (
//           <TouchableOpacity style={{justifyContent:'center'}} onPress={() => setSearchQuery('')}>
//             <Image source={icons?.close1Icon} style={styles.close1Icon} />
//           </TouchableOpacity>
//         ) : null}
//       </View>
//     </View>
//   );
// };

// export default SearchBarView;


import React, { useState } from "react";
import { View, TextInput, Image, TouchableOpacity } from "react-native";
import styles from "./searchBarView.styles";
import { colors } from "../../../utils/colors";
import { constant } from "../../appConstant/constant";
import { icons } from "../../../utils/icons";
import DropDownPicker from "react-native-dropdown-picker";

const SearchBarView = ({ searchQuery, setSearchQuery, searchField, setSearchField, fieldOptions }) => {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState(searchField || 'all');
  const [items, setItems] = useState(fieldOptions?.map(option => ({
    label: option.label,
    value: option.value,
  })));

  return (
    <View style={styles.container}>
      <View style={styles.dropdownContainer}>
        <DropDownPicker
          open={open}
          value={value}
          items={items}
          setOpen={setOpen}
          setValue={setValue}
          setItems={setItems}
          onChangeValue={(value) => setSearchField(value)}
          style={styles.dropdown}
          dropDownContainerStyle={styles.dropDownContainer}
          textStyle={styles.dropdownText}
          arrowIconStyle={styles.arrowIcon}
          tickIconStyle={styles.tickIcon}
        />
      </View>
      <View style={styles.searchInputContainer}>
        <Image source={icons?.searchIcon} style={styles.searchIcon} />
        <TextInput
          style={styles.searchBar}
          placeholder={constant?.searchAnything}
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor={colors?.secondary}
        />
        {searchQuery ? (
          <TouchableOpacity style={{ justifyContent: 'center' }} onPress={() => setSearchQuery('')}>
            <Image source={icons?.close1Icon} style={styles.close1Icon} />
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

export default SearchBarView;

