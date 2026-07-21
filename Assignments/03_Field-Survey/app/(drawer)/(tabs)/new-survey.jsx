import React, { useState } from 'react';
import {
    View,
    Text,
    ScrollView,
    StyleSheet,
    Pressable,
    Platform,
} from 'react-native';
import { router } from 'expo-router';
import { Picker } from '@react-native-picker/picker';
import DateTimePicker from '@react-native-community/datetimepicker';
import AppHeader from '../../../components/AppHeader';
import SurveyInput from '../../../components/SurveyInput';
import { useSurvey } from '../../../context/SurveyContext';

export default function NewSurvey() {
    const { draftSurvey, setDraftSurvey } = useSurvey();

    const [siteName, setSiteName] = useState(draftSurvey?.siteName || '');
    const [clientName, setClientName] = useState(draftSurvey?.clientName || '');
    const [description, setDescription] = useState(draftSurvey?.description || '');
    const [priority, setPriority] = useState(draftSurvey?.priority || '');
    const [date, setDate] = useState(draftSurvey?.date ? new Date(draftSurvey.date) : new Date());
    const [showDatePicker, setShowDatePicker] = useState(false);

    const [errors, setErrors] = useState({});

    const validate = () => {
        let isValid = true;
        const newErrors = {};

        if (!siteName.trim()) {
            newErrors.siteName = 'Site name is required';
            isValid = false;
        }
        if (!clientName.trim()) {
            newErrors.clientName = 'Client name is required';
            isValid = false;
        }
        if (!priority) {
            newErrors.priority = 'Priority is required';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleNext = () => {
        if (validate()) {
            // Create draft survey while preserving camera/location/contact if editing
            const draft = {
                ...draftSurvey,
                siteName: siteName.trim(),
                clientName: clientName.trim(),
                description: description.trim(),
                priority: priority,
                date: date.toISOString(),
            };
            setDraftSurvey(draft);
            router.push('/(drawer)/camera');
        }
    };

    const onDateChange = (event, selectedDate) => {
        const currentDate = selectedDate || date;
        setShowDatePicker(Platform.OS === 'ios');
        setDate(currentDate);
    };

    const isFormValid = siteName.trim() !== '' && clientName.trim() !== '' && priority !== '';

    return (
        <View style={styles.container}>
            <AppHeader title="New Survey" showDrawer />

            <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
                <SurveyInput
                    label="Site Name *"
                    placeholder="Enter site name"
                    value={siteName}
                    onChangeText={(text) => {
                        setSiteName(text);
                        if (errors.siteName) setErrors({ ...errors, siteName: '' });
                    }}
                    error={errors.siteName}
                />

                <SurveyInput
                    label="Client Name *"
                    placeholder="Enter client name"
                    value={clientName}
                    onChangeText={(text) => {
                        setClientName(text);
                        if (errors.clientName) setErrors({ ...errors, clientName: '' });
                    }}
                    error={errors.clientName}
                />

                <SurveyInput
                    label="Description"
                    placeholder="Enter survey description..."
                    value={description}
                    onChangeText={setDescription}
                    multiline
                />

                <View style={styles.fieldContainer}>
                    <Text style={styles.label}>Priority *</Text>
                    <View style={[styles.pickerContainer, errors.priority ? styles.inputError : null]}>
                        <Picker
                            selectedValue={priority}
                            onValueChange={(itemValue) => {
                                setPriority(itemValue);
                                if (errors.priority) setErrors({ ...errors, priority: '' });
                            }}
                            style={styles.picker}
                        >
                            <Picker.Item label="Select priority..." value="" color="#9CA3AF" />
                            <Picker.Item label="Low" value="Low" />
                            <Picker.Item label="Medium" value="Medium" />
                            <Picker.Item label="High" value="High" />
                        </Picker>
                    </View>
                    {errors.priority && <Text style={styles.errorText}>{errors.priority}</Text>}
                </View>

                <View style={styles.fieldContainer}>
                    <Text style={styles.label}>Date *</Text>
                    <Pressable
                        style={styles.dateButton}
                        onPress={() => setShowDatePicker(true)}
                    >
                        <Text style={styles.dateText}>{date.toLocaleDateString()}</Text>
                    </Pressable>
                    {showDatePicker && (
                        <DateTimePicker
                            value={date}
                            mode="date"
                            maximumDate={new Date()}
                            onChange={(event, selectedDate) => {
                                if (selectedDate) {
                                    const today = new Date();
                                    today.setHours(23, 59, 59, 999);
                                    if (selectedDate > today) {
                                        Alert.alert("Invalid Date", "You cannot select a future date.");
                                        return;
                                    }
                                    setDate(selectedDate);
                                }
                            }}
                        />
                    )}
                </View>

                <Pressable
                    style={[styles.submitButton, !isFormValid && styles.submitButtonDisabled]}
                    onPress={handleNext}
                    disabled={!isFormValid}
                >
                    <Text style={styles.submitButtonText}>Continue to Camera</Text>
                </Pressable>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    scroll: {
        flex: 1,
    },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    fieldContainer: {
        marginBottom: 16,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: '#374151',
        marginBottom: 6,
    },
    pickerContainer: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 8,
        overflow: 'hidden',
    },
    picker: {
        height: 50,
        width: '100%',
    },
    inputError: {
        borderColor: '#EF4444',
    },
    errorText: {
        color: '#EF4444',
        fontSize: 12,
        marginTop: 4,
    },
    dateButton: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 8,
        paddingHorizontal: 14,
        paddingVertical: 14,
    },
    dateText: {
        fontSize: 16,
        color: '#111827',
    },
    submitButton: {
        backgroundColor: '#2563EB',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 10,
        shadowColor: '#2563EB',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    submitButtonDisabled: {
        backgroundColor: '#9CA3AF',
        shadowOpacity: 0,
        elevation: 0,
    },
    submitButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
