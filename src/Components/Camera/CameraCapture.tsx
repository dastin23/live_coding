import Webcam from "react-webcam";
import { FiCamera, FiRefreshCw } from "react-icons/fi";

import useCamera from "../../hooks/useCamera";

interface Props {
  onCapture?: (image: string) => void;
}

export default function CameraCapture({ onCapture }: Props) {
  const { webcamRef, image, capture, retake } = useCamera();

  const handleCapture = () => {
    const img = capture();

    if (img && onCapture) {
      onCapture(img);
    }
  };

  return (
    <div className="camera-wrapper">
      {!image ? (
        <>
          <Webcam
            ref={webcamRef}
            audio={false}
            mirrored
            screenshotFormat="image/jpeg"
            videoConstraints={{
              facingMode: "user",
            }}
            className="camera"
          />

          <button className="capture-btn" onClick={handleCapture}>
            <FiCamera />
            Capture Photo
          </button>
        </>
      ) : (
        <>
          <img src={image} alt="Captured" className="preview" />

          <button className="retake-btn" onClick={retake}>
            <FiRefreshCw />
            Retake Photo
          </button>
        </>
      )}
    </div>
  );
}
