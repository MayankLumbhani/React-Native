import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    Alert,
    ActivityIndicator,
    ScrollView,
} from 'react-native';
import * as Location from 'expo-location';
import * as Clipboard from 'expo-clipboard';
import { router } from 'expo-router';
import AppHeader from '../../components/AppHeader';
import { useSurvey } from '../../context/SurveyContext';

export default function LocationScreen() {
    const { draftSurvey, setDraftSurvey } = useSurvey();
    const [location, setLocation] = useState(
        draftSurvey?.latitude
            ? {
                latitude: draftSurvey.latitude,
                longitude: draftSurvey.longitude,
                accuracy: draftSurvey.accuracy,
                altitude: null,
                altitudeAccuracy: null,
                heading: null,
                speed: null,
            }
            : null,
    );
    const [loading, setLoading] = useState(false);
    const [permissionGranted, setPermissionGranted] = useState(false);

    // Automatically request on mount if not already fetched
    useEffect(() => {
        if (!draftSurvey?.latitude) {
            getCurrentLocation();
        } else {
            setPermissionGranted(true);
        }
    }, [draftSurvey]);

    const getCurrentLocation = async () => {
        try {
            setLoading(true);

            const { status } = await Location.requestForegroundPermissionsAsync();

            if (status !== 'granted') {
                Alert.alert(
                    'Permission Denied',
                    'Location permission is required to log survey coordinates.',
                );
                setPermissionGranted(false);
                return;
            }

            setPermissionGranted(true);

            const currentLocation = await Location.getCurrentPositionAsync({
                accuracy: Location.Accuracy.High,
            });

            setLocation(currentLocation.coords);
        } catch (_error) {
            Alert.alert('Error', 'Unable to fetch location.');
        } finally {
            setLoading(false);
        }
    };

    const copyLocation = async () => {
        if (!location) return;

        const text = `${location.latitude}, ${location.longitude}`;
        await Clipboard.setStringAsync(text);

        Alert.alert('Copied', 'Coordinates copied to clipboard.');
    };

    const handleNext = () => {
        if (draftSurvey) {
            setDraftSurvey({
                ...draftSurvey,
                latitude: location?.latitude || null,
                longitude: location?.longitude || null,
                accuracy: location?.accuracy || null,
            });
        }
        router.push('/(drawer)/contacts');
    };

    const handleSkip = () => {
        if (draftSurvey) {
            setDraftSurvey({
                ...draftSurvey,
                latitude: null,
                longitude: null,
                accuracy: null,
            });
        }
        router.push('/(drawer)/contacts');
    };

    return (
        <View style={styles.container}>
            <AppHeader title="Location" showDrawer />

            <ScrollView contentContainerStyle={styles.content}>
                {loading ? (
                    <View style={styles.center}>
                        <ActivityIndicator size="large" color="#2563EB" />
                        <Text style={styles.loadingText}>Acquiring high-accuracy GPS...</Text>
                    </View>
                ) : location ? (
                    <View style={styles.card}>
                        <View style={styles.statRow}>
                            <Text style={styles.label}>Latitude</Text>
                            <Text style={styles.value}>{location.latitude.toFixed(6)}</Text>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.statRow}>
                            <Text style={styles.label}>Longitude</Text>
                            <Text style={styles.value}>{location.longitude.toFixed(6)}</Text>
                        </View>

                        <View style={styles.divider} />

                        <View style={styles.statRow}>
                            <Text style={styles.label}>Accuracy</Text>
                            <Text style={styles.value}>± {location.accuracy?.toFixed(1)} meters</Text>
                        </View>

                        <View style={styles.actionGrid}>
                            <Pressable
                                style={[styles.actionBtn, styles.refreshBtn]}
                                onPress={getCurrentLocation}
                            >
                                <Text style={styles.actionBtnText}>Refresh</Text>
                            </Pressable>

                            <Pressable
                                style={[styles.actionBtn, styles.copyBtn]}
                                onPress={copyLocation}
                            >
                                <Text style={styles.actionBtnText}>Copy</Text>
                            </Pressable>
                        </View>
                    </View>
                ) : (
                    <View style={styles.center}>
                        <Text style={styles.permissionText}>
                            {!permissionGranted
                                ? 'Location permission is required mapping the site.'
                                : 'No location acquired yet.'}
                        </Text>

                        <Pressable style={styles.button} onPress={getCurrentLocation}>
                            <Text style={styles.buttonText}>
                                {!permissionGranted ? 'Grant & Fetch Location' : 'Fetch Location'}
                            </Text>
                        </Pressable>
                    </View>
                )}
            </ScrollView>

            {/* Bottom Sticky Action Bar */}
            <View style={styles.bottomBar}>
                <Pressable style={styles.skipButton} onPress={handleSkip}>
                    <Text style={styles.skipButtonText}>Skip Step</Text>
                </Pressable>

                <Pressable
                    style={[styles.continueButton, !location && styles.disabledButton]}
                    onPress={handleNext}
                    disabled={!location}
                >
                    <Text style={styles.continueButtonText}>Save & Continue</Text>
                </Pressable>
            </View>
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
        flexGrow: 1,
        justifyContent: 'center',
    },
    center: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    loadingText: {
        marginTop: 16,
        color: '#4B5563',
        fontSize: 16,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
    },
    statRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 12,
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        color: '#6B7280',
    },
    value: {
        fontSize: 16,
        fontWeight: '700',
        color: '#111827',
    },
    divider: {
        height: 1,
        backgroundColor: '#E5E7EB',
    },
    actionGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 24,
        gap: 12,
    },
    actionBtn: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 10,
        alignItems: 'center',
    },
    refreshBtn: {
        backgroundColor: '#374151',
    },
    copyBtn: {
        backgroundColor: '#10B981',
    },
    actionBtnText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 15,
    },
    permissionText: {
        fontSize: 16,
        color: '#4B5563',
        textAlign: 'center',
        marginBottom: 20,
    },
    button: {
        backgroundColor: '#2563EB',
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 10,
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    bottomBar: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        paddingBottom: 40, // safe area spacing
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    skipButton: {
        paddingVertical: 14,
        paddingHorizontal: 20,
    },
    skipButtonText: {
        color: '#6B7280',
        fontWeight: '600',
        fontSize: 16,
    },
    continueButton: {
        flex: 1,
        marginLeft: 12,
        backgroundColor: '#2563EB',
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
    },
    disabledButton: {
        backgroundColor: '#9CA3AF',
    },
    continueButtonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
