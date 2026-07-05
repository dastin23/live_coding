export interface CameraState {
    image: string | null;
    isCameraReady: boolean;
}

export interface CameraHook extends CameraState {
    webcamRef: React.RefObject<any>;

    capture: () => void;

    reset: () => void;

    onUserMedia: () => void;
}