import { StyleSheet } from 'react-native';
import { colors } from '../../../utils/colors';
import { scaleFont, scaleHeight, scaleWidth } from '../../functions/responsive';
import { fontSizes, fontWeights } from '../../../utils/fonts';

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: colors?.samiTransparent,
    },
    modalContent: {
        width: '90%',
        maxHeight: '85%',
        padding: scaleWidth(20),
        backgroundColor: colors?.white,
        borderRadius: 10,
    },
    titleView: {
        justifyContent:'center',
        alignItems:'center'
    },
    title: {
        fontSize: scaleFont(fontSizes?.H5),
        fontWeight: fontWeights?.BOLD,
        marginBottom: scaleHeight(20),
        color: colors?.appColor,
    },
    instructions: {
        fontSize: scaleFont(fontSizes?.TEXT_20),
        marginBottom: scaleHeight(10),
        color: colors?.appColor
    },
});

export default styles;