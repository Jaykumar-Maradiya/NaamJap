import { StyleSheet } from "react-native";
import { scaleFont, scaleHeight, scaleWidth } from "../../functions/responsive";
import { fontSizes, fontWeights } from "../../../utils/fonts";
import { colors } from "../../../utils/colors";

const styles = StyleSheet.create({
    toastContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#333',
        padding: scaleWidth(10),
        borderRadius: 8,
        width:'95%'
    },
    logo: {
        width: scaleWidth(80),
        height: scaleHeight(50),
        marginRight: scaleWidth(20),
        resizeMode:'contain',
        tintColor:colors?.white
    },
    messageContainer: {
        flex: 1,
    },
    text1: {
        fontSize: scaleFont(fontSizes?.TEXT_16),
        color: colors?.white,
        fontWeight: fontWeights?.BOLD,
    },
    text2: {
        fontSize: scaleFont(fontSizes?.TEXT_14),
        color: colors?.white,
    },
    successToast: {
        backgroundColor: '#4caf50', // Green color for success
    },
    errorToast : {
        backgroundColor:colors?.red
    }
});

export default styles;