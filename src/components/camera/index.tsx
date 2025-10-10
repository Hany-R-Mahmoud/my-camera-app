import { Camera, CameraResultType, CameraSource } from "@capacitor/camera";
import { useState } from "react";
import Image from "next/image"; // ✅ Add Next.js Image import

export default function CameraComponent() {
  const [photo, setPhoto] = useState<string | null>(null);

  const takePicture = async () => {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: true,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Prompt,
      });

      setPhoto(image.dataUrl || null);
    } catch (error) {
      console.error("Camera error:", error);
    }
  };

  const takeFromCamera = async () => {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera,
      });

      setPhoto(image.dataUrl || null);
    } catch (error) {
      console.error("Camera error:", error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <button
        onClick={takePicture}
        style={{ margin: "10px", padding: "10px 20px" }}
      >
        Take Photo (Prompt)
      </button>
      <button
        onClick={takeFromCamera}
        style={{ margin: "10px", padding: "10px 20px" }}
      >
        Camera Only
      </button>

      {photo && (
        <div style={{ marginTop: "20px" }}>
          {/* ✅ Replace img with Next.js Image component */}
          <Image
            src={photo}
            alt="Captured photo"
            width={400}
            height={300}
            style={{ maxWidth: "100%", height: "auto" }}
            unoptimized // Required for data URLs
          />
        </div>
      )}
    </div>
  );
}
