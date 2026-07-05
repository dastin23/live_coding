import { useCallback, useRef, useState } from "react";
import Webcam from "react-webcam";

export default function useCamera() {
  const webcamRef = useRef<Webcam>(null);

  const [image, setImage] = useState<string | null>(null);

  const capture = useCallback((): string | null => {
    if (!webcamRef.current) return null;

    const screenshot = webcamRef.current.getScreenshot();

    if (!screenshot) return null;

    setImage(screenshot);

    return screenshot;
  }, []);

  const retake = () => {
    setImage(null);
  };

  return {
    webcamRef,
    image,
    capture,
    retake,
  };
}