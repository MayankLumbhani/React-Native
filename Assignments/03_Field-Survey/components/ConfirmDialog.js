import { Alert } from 'react-native';

export function showConfirmDialog({
    title,
    message,
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    onConfirm,
    onCancel,
    destructive = false,
}) {
    Alert.alert(title, message, [
        {
            text: cancelLabel,
            style: 'cancel',
            onPress: onCancel,
        },
        {
            text: confirmLabel,
            style: destructive ? 'destructive' : 'default',
            onPress: onConfirm,
        },
    ]);
}
