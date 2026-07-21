import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    Alert,
    ScrollView,
    TextInput,
} from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';
import AppHeader from '../../components/AppHeader';
import { useSurvey } from '../../context/SurveyContext';
import { showConfirmDialog } from '../../components/ConfirmDialog';

export default function ClipboardScreen() {
    const { draftSurvey, setDraftSurvey, surveys } = useSurvey();

    // Use either the draft ID or the most recent survey ID if it exists
    const activeSurveyId = draftSurvey?.id || (surveys.length > 0 ? surveys[0].id : 'No active survey');
    const contactNumber = draftSurvey?.contactNumber || 'No contact linked';
    const locationText = draftSurvey?.latitude && draftSurvey?.longitude
        ? `${draftSurvey.latitude}, ${draftSurvey.longitude}`
        : 'No location available';

    const [notes, setNotes] = useState(draftSurvey?.notes || '');

    const copyToClipboard = async (text, label) => {
        if (text === 'No active survey' || text === 'No contact linked' || text === 'No location available') {
            Alert.alert('Unavailable', 'Data is not available to copy.');
            return;
        }

        await Clipboard.setStringAsync(text);
        Alert.alert('Copied', `${label} copied to clipboard!`);
    };

    const pasteFromClipboard = async () => {
        try {
            const hasString = await Clipboard.hasStringAsync();
            if (!hasString) {
                Alert.alert('Empty', 'Clipboard is empty.');
                return;
            }

            const content = await Clipboard.getStringAsync();
            setNotes((prev) => (prev ? prev + '\n' + content : content).trim());

            // Auto-save notes to context
            if (draftSurvey) {
                setDraftSurvey({ ...draftSurvey, notes: content });
            }

            Alert.alert('Pasted', 'Notes updated from clipboard.');
        } catch (_e) {
            Alert.alert('Error', 'Could not read clipboard.');
        }
    };

    const clearClipboard = () => {
        showConfirmDialog({
            title: 'Clear Clipboard',
            message: 'Are you sure you want to clear your clipboard data?',
            destructive: true,
            onConfirm: async () => {
                await Clipboard.setStringAsync('');
                Alert.alert('Cleared', 'Clipboard has been cleared.');
            },
        });
    };

    const saveNotes = (text) => {
        setNotes(text);
        if (draftSurvey) {
            setDraftSurvey({ ...draftSurvey, notes: text });
        }
    };

    return (
        <View style={styles.container}>
            <AppHeader title="Clipboard Utility" showDrawer />

            <ScrollView contentContainerStyle={styles.content}>
                <Text style={styles.sectionTitle}>Copy Data</Text>

                <Pressable
                    style={styles.card}
                    onPress={() => copyToClipboard(activeSurveyId, 'Survey ID')}
                >
                    <View style={styles.row}>
                        <View>
                            <Text style={styles.label}>Active Survey ID</Text>
                            <Text style={styles.value} numberOfLines={1}>{activeSurveyId}</Text>
                        </View>
                        <Ionicons name="copy-outline" size={24} color="#2563EB" />
                    </View>
                </Pressable>

                <Pressable
                    style={styles.card}
                    onPress={() => copyToClipboard(contactNumber, 'Contact Number')}
                >
                    <View style={styles.row}>
                        <View>
                            <Text style={styles.label}>Linked Contact Number</Text>
                            <Text style={styles.value}>{contactNumber}</Text>
                        </View>
                        <Ionicons name="copy-outline" size={24} color="#2563EB" />
                    </View>
                </Pressable>

                <Pressable
                    style={styles.card}
                    onPress={() => copyToClipboard(locationText, 'Location')}
                >
                    <View style={styles.row}>
                        <View>
                            <Text style={styles.label}>Current Location</Text>
                            <Text style={styles.value}>{locationText}</Text>
                        </View>
                        <Ionicons name="copy-outline" size={24} color="#2563EB" />
                    </View>
                </Pressable>

                <Text style={[styles.sectionTitle, { marginTop: 16 }]}>Survey Notes</Text>

                <View style={styles.notesContainer}>
                    <TextInput
                        style={styles.textArea}
                        multiline
                        placeholder="survey notes..."
                        value={notes}
                        onChangeText={saveNotes}
                        textAlignVertical="top"
                    />
                    <Pressable style={styles.pasteBtn} onPress={pasteFromClipboard}>
                        <Ionicons name="clipboard-outline" size={20} color="#FFFFFF" style={{ marginRight: 6 }} />
                        <Text style={styles.pasteBtnText}>Paste from Clipboard</Text>
                    </Pressable>
                </View>

                <Pressable style={styles.clearBtn} onPress={clearClipboard}>
                    <Ionicons name="trash-outline" size={20} color="#EF4444" style={{ marginRight: 6 }} />
                    <Text style={styles.clearBtnText}>Clear Clipboard Data</Text>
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
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#111827',
        marginBottom: 16,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    label: {
        fontSize: 13,
        color: '#6B7280',
        marginBottom: 4,
    },
    value: {
        fontSize: 15,
        fontWeight: '600',
        color: '#111827',
        maxWidth: 250,
    },
    notesContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E5E7EB',
        overflow: 'hidden',
        marginBottom: 24,
    },
    textArea: {
        height: 120,
        padding: 16,
        fontSize: 16,
        color: '#111827',
    },
    pasteBtn: {
        backgroundColor: '#2563EB',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 14,
    },
    pasteBtnText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 15,
    },
    clearBtn: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 14,
        backgroundColor: '#FEE2E2',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#FCA5A5',
    },
    clearBtnText: {
        color: '#EF4444',
        fontWeight: 'bold',
        fontSize: 15,
    },
});
