import React, { useRef, useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    Image,
    Alert,
    ActivityIndicator,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import AppHeader from '../../components/AppHeader';
import { useSurvey } from '../../context/SurveyContext';
import { showConfirmDialog } from '../../components/ConfirmDialog';

export default function CameraScreen() {
    const cameraRef = useRef(null);
    const { draftSurvey, setDraftSurvey } = useSurvey();
    const [permission, requestPermission] = useCameraPermissions();

    const [photo, setPhoto] = useState(draftSurvey?.photoUri || null);
    const [captureTime, setCaptureTime] = useState(draftSurvey?.photoCapturedAt || null);
    const [showCamera, setShowCamera] = useState(false);
    const [loading, setLoading] = useState(false);

    // If returning to the screen and there's no photo, turn on the camera.
    useEffect(() => {
        if (permission?.granted && !photo) {
            setShowCamera(true);
        }
    }, [permission, photo]);

    if (!permission) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#2563EB" />
            </View>
        );
    }

    if (!permission.granted) {
        return (
            <View style={styles.container}>
                <AppHeader title="Camera" showDrawer />

                <View style={styles.center}>
                    <Text style={styles.permissionText}>
                        Camera permission is required to capture site photos.
                    </Text>

                    <Pressable style={styles.button} onPress={requestPermission}>
                        <Text style={styles.buttonText}>Grant Permission</Text>
                    </Pressable>
                </View>
            </View>
        );
    }

    const openCamera = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setShowCamera(true);
        }, 400); // Give camera time to mount smoothly
    };

    const takePicture = async () => {
        try {
            if (!cameraRef.current) return;

            const result = await cameraRef.current.takePictureAsync();

            if (result) {
                setPhoto(result.uri);
                setCaptureTime(new Date().toISOString());
                setShowCamera(false);
            }
        } catch (_error) {
            Alert.alert('Error', 'Failed to capture photo.');
        }
    };

    const deletePhoto = () => {
        showConfirmDialog({
            title: 'Delete Photo',
            message: 'Are you sure you want to delete this photo?',
            destructive: true,
            onConfirm: () => {
                setPhoto(null);
                setCaptureTime(null);
                openCamera();
            }
        });
    };

    const handleNext = () => {
        // Save to context and navigate to next step
        if (draftSurvey) {
            setDraftSurvey({
                ...draftSurvey,
                photoUri: photo,
                photoCapturedAt: captureTime,
            });
        }
        router.push('/(drawer)/location');
    };

    const handleSkip = () => {
        if (draftSurvey) {
            setDraftSurvey({
                ...draftSurvey,
                photoUri: null,
                photoCapturedAt: null,
            });
        }
        router.push('/(drawer)/location');
    };

    return (
        <View style={styles.container}>
            <AppHeader title="Camera" showDrawer />

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color="#2563EB" />
                    <Text style={{ marginTop: 10 }}>Opening Camera...</Text>
                </View>
            ) : showCamera ? (
                <View style={styles.cameraContainer}>
                    <CameraView ref={cameraRef} style={styles.camera} facing="back" />

                    <View style={styles.cameraControls}>
                        <Pressable style={styles.skipButton} onPress={handleSkip}>
                            <Text style={styles.skipButtonText}>Skip Step</Text>
                        </Pressable>

                        <Pressable style={styles.captureButton} onPress={takePicture}>
                            <View style={styles.captureInner} />
                        </Pressable>

                        <View style={{ width: 80 }} />
                    </View>
                </View>
            ) : (
                <View style={styles.center}>
                    {photo ? (
                        <>
                            <Image source={{ uri: photo }} style={styles.image} />
                            <Text style={styles.timeLabel}>Captured At</Text>
                            <Text style={styles.dateText}>
                                {captureTime ? new Date(captureTime).toLocaleString() : ''}
                            </Text>

                            <View style={styles.actionRow}>
                                <Pressable style={styles.actionBtn} onPress={openCamera}>
                                    <Text style={styles.actionBtnText}>Retake</Text>
                                </Pressable>

                                <Pressable
                                    style={[styles.actionBtn, styles.deleteBtn]}
                                    onPress={deletePhoto}
                                >
                                    <Text style={styles.actionBtnText}>Delete</Text>
                                </Pressable>
                            </View>

                            <Pressable style={styles.continueButton} onPress={handleNext}>
                                <Text style={styles.continueButtonText}>Save & Continue</Text>
                            </Pressable>
                        </>
                    ) : (
                        <View style={styles.center}>
                            <Text style={styles.permissionText}>No photo captured.</Text>
                            <Pressable style={styles.button} onPress={openCamera}>
                                <Text style={styles.buttonText}>Open Camera</Text>
                            </Pressable>
                            <Pressable style={[styles.button, styles.skipBtn]} onPress={handleSkip}>
                                <Text style={[styles.buttonText, { color: '#374151' }]}>Skip Step</Text>
                            </Pressable>
                        </View>
                    )}
                </View>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F3F4F6',
    },
    cameraContainer: {
        flex: 1,
    },
    camera: {
        flex: 1,
    },
    cameraControls: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        padding: 30,
        paddingBottom: 40,
        backgroundColor: 'rgba(0,0,0,0.5)',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    captureButton: {
        width: 72,
        height: 72,
        borderRadius: 36,
        backgroundColor: 'rgba(255,255,255,0.3)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    captureInner: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#FFFFFF',
    },
    skipButton: {
        padding: 10,
        width: 80,
        alignItems: 'center',
    },
    skipButtonText: {
        color: '#FFFFFF',
        fontWeight: '600',
        fontSize: 16,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    permissionText: {
        fontSize: 16,
        marginBottom: 20,
        textAlign: 'center',
        color: '#374151',
    },
    image: {
        width: 320,
        height: 420,
        borderRadius: 16,
        marginBottom: 20,
    },
    timeLabel: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#111827',
    },
    dateText: {
        fontSize: 14,
        color: '#6B7280',
        marginBottom: 24,
        marginTop: 4,
    },
    actionRow: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 24,
    },
    actionBtn: {
        backgroundColor: '#374151',
        paddingHorizontal: 28,
        paddingVertical: 12,
        borderRadius: 10,
    },
    deleteBtn: {
        backgroundColor: '#EF4444',
    },
    actionBtnText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
    },
    button: {
        backgroundColor: '#2563EB',
        paddingHorizontal: 24,
        paddingVertical: 14,
        borderRadius: 10,
        minWidth: 200,
        alignItems: 'center',
        marginBottom: 12,
    },
    skipBtn: {
        backgroundColor: '#E5E7EB',
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
    continueButton: {
        backgroundColor: '#2563EB',
        paddingHorizontal: 24,
        paddingVertical: 16,
        borderRadius: 12,
        width: '100%',
        alignItems: 'center',
        shadowColor: '#2563EB',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    continueButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: 'bold',
    },
});
