import { Component } from '@angular/core';
import { Camera, CameraResultType, CameraSource, Photo } from '@capacitor/camera';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page {
public image: string | undefined | null = null;

constructor() {}

  // Take photo with camera and save to gallary
  async takePicture() {
    const photo: Photo = await Camera.getPhoto({
      quality: 90,
      allowEditing: false,
      resultType: CameraResultType.Uri,
      source: CameraSource.Camera, // image comes from camera app
      saveToGallery: true,
    });

    this.image = photo.webPath || null;
  }

  // pick an image from gallary, crop it, and show it in app
  async cropPicture() {
    const cropped: Photo = await Camera.getPhoto({
      quality: 90,
      allowEditing: true, // open crop editor
      resultType: CameraResultType.Uri,
      source: CameraSource.Photos, // image comes from gallery app
      saveToGallery: true,
    });

    this.image = cropped.webPath || null;
  }
}
