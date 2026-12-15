import { StyleSheet, Text, View, Button } from 'react-native'
import React, { useState,useRef } from 'react'
import { Directory, File, Paths } from 'expo-file-system';

const download = () => {
    const [dire, setDir] = useState({});
    const [file, SetFile] = useState({})
    const [progress, setProgress] = useState(0)
    const controllerRef = useRef(null)

    const handleDownload = async () => {
        const folder = new Directory(Paths.document, value)
        folder.create({
            idempotent: true,
            intermediates: true
        })
        setDir(folder);
        const controller = new AbortController();
        controllerRef.current = controller;

        const url = 'https://unsplash.com/photos/man-in-suit-with-patterned-tie-and-rings-SyFlFwnc4hc'

        try {
            const files = await File.downloadFileAsync(url, dire, {
                idempotent: true,

                onProgress: ({ byteswritten, totalBytes }) => {
                    if (totalBytes > 0) {
                        const calc = (byteswritten / totalBytes) * 100;
                        setProgress(calc);


                    }
                }
            })
        }
        catch (err) {
            console.log(err);

        }
    }

    const cancelDownload = () => {
        if (controllerRef.current) {
            controllerRef.current.abort();
            controllerRef.current = null;
        }
    }
        return (
            <View>
                <Text>download</Text>
                <Button title='click to download' onPress={handleDownload} />
                <Text>{progress * 100}</Text>
                <Button title='cancel download' onPress={cancelDownload} />
            </View>
        )
    }

    export default download;

    const styles = StyleSheet.create({})