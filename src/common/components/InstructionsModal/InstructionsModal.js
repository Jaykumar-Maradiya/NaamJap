import React, { useEffect, useState } from 'react';
import { Modal, View, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import styles from './InstructionsModal.styles';
import Button from '../Button/button';
import { scaleHeight } from '../../functions/responsive';
import { instructionsText } from './Instructions.constant';

const InstructionsModal = () => {
    const [isFirstLaunch, setIsFirstLaunch] = useState(false);
    const [modalVisible, setModalVisible] = useState(false);

    useEffect(() => {
        const checkFirstLaunch = async () => {
            try {
                const hasLaunched = await AsyncStorage.getItem('hasLaunched');
                if (!hasLaunched) {
                    setIsFirstLaunch(true);
                    setModalVisible(true);
                    await AsyncStorage.setItem('hasLaunched', 'true');
                }
            } catch (error) {
                console.error('Failed to check first launch:', error);
            }
        };

        checkFirstLaunch();
    }, []);

    const closeModal = () => {
        setModalVisible(false);
    };

    return (
        <Modal
            visible={modalVisible}
            animationType="slide"
            transparent={true}
        >
            <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                    <View style={styles.titleView}>
                        <Text style={styles.title}>{instructionsText?.welcome}</Text>
                    </View>
                    <Text style={styles.instructions}>
                        {instructionsText?.BriefWelcome1}
                    </Text>
                    <Button
                        onPress={closeModal}
                        buttonText={instructionsText?.gotIt}
                        customStyles={{
                            container: {
                                paddingBottom: scaleHeight(5),
                            },
                        }}
                    />
                </View>
            </View>
        </Modal>
    );
};

export default InstructionsModal;