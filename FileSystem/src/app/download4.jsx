import { View, Text, Button } from "react-native";
import { File, Paths, Directory } from "expo-file-system";
import { useRef, useState } from "react";
export default function FileSystem() {

  const [progress, setProgress] = useState(0);
  const taskRef = useRef(null);
  const startDownload = async () => {
    try {

        setProgress(0);

      const url = "https://pixabay.com/videos/download/x-35264_medium.mp4";

      const destination = new File(Paths.document, "sample.mp4");

      const task = File.createDownloadTask(url, destination, {
        onProgress : ({ bytesWritten, totalBytes }) => {
            if(totalBytes > 0) {
                const percentage = (bytesWritten/totalBytes)*100;
                setProgress(percentage);
            }
        }
      })

      taskRef.current = task;

      const file = await task.downloadAsync();

      if(file){
        setProgress(100);
        console.log(file.uri);
      }
      else{
        console.log("download stopped");
      }

    } catch (err) {
      console.log(err);
    }
  };

  const pauseDownload = async () => {

    console.log("Pause button triggered");

    const task = taskRef.current;

    if(!task || task.state !== "active") return;

    try{
        const file = await task.pauseAsync();
        console.log(file.uri);
    }
    catch (err){
        console.log(err);
    }

  }

  const resumeDownload = async () => {

    const task = taskRef.current;

    if(!task || task.state !== "paused") return;

    try{

        const file = await task.resumeAsync();

        if(file){
            setProgress(100);
            console.log(file.uri);
        }
        else{
            console.log("Download paused");
        }
    }
    catch(error){
        console.log(error)
    }

  }

  return (
    <View style = {{flex : 1, backgroundColor : "white", alignItems : "center", justifyContent : "center"}}>
      <Text>Expo File System </Text>

      <Text>{Math.round(progress)}%</Text>

      <Button title="Start Download" onPress={startDownload} />

      <View style={{ height: 100 }} />

      <Button title="Pause Download" onPress={pauseDownload} />

      <View style={{ height: 100 }} />

      <Button title="Resume Download" onPress={resumeDownload} />
    </View>
  );
}