'use client';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { useState } from 'react';

export default function CameraComponent() {
  const [photo, setPhoto] = useState<string | null>(null);

  const takePicture = async () => {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: true,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Prompt // Allows camera or photo gallery
      });

      setPhoto(image.dataUrl || null);
    } catch (error) {
      console.error('Camera error:', error);
    }
  };

  const takeFromCamera = async () => {
    try {
      const image = await Camera.getPhoto({
        quality: 90,
        allowEditing: false,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Camera // Direct camera access
      });

      setPhoto(image.dataUrl || null);
    } catch (error) {
      console.error('Camera error:', error);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <button onClick={takePicture} style={{ margin: '10px', padding: '10px 20px' }}>
        Take Photo (Prompt)
      </button>
      <button onClick={takeFromCamera} style={{ margin: '10px', padding: '10px 20px' }}>
        Camera Only
      </button>
      
      {photo && (
        <div style={{ marginTop: '20px' }}>
          <img src={photo} alt="Captured" style={{ maxWidth: '100%', height: 'auto' }} />
        </div>
      )}
    </div>
  );
}
