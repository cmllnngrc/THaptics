import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';
import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonCardContent,
  IonCardTitle,
  IonCard,
  IonCardHeader,
  IonCardSubtitle,
  IonText,
  IonItem,
  IonChip,
  IonInput,
  IonGrid,
  IonRow,
  IonCol,
  IonAlert,
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    IonAlert,
    IonCol,
    IonRow,
    IonGrid,
    IonInput,
    IonChip,
    IonItem,
    IonText,
    IonCardSubtitle,
    IonCardHeader,
    IonCard,
    IonCardTitle,
    IonCardContent,
    IonButton,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    FormsModule,
  ],
})
export class HomePage {
  /*---------------
  │ DYNAMIC IMPACT
  ----------------*/
  ImpactStyleNaGustoKo = ImpactStyle; //declaration
  // Impact method
  async fireImpact(AnongKlasengImpact: ImpactStyle) {
    await Haptics.impact({
      style: AnongKlasengImpact,
    });
  }

  /*---------------
  │ STATIC IMPACT
  ----------------*/
  async fireImpactHeavy() {
    await Haptics.impact({
      style: ImpactStyle.Heavy, //change this based on what ImpactStyle you want Light, Medium, Heavy
    });
  }

  /*---------------
  │ STATIC VIBRATE
  ----------------*/
  async fireStaticVibrateDefault() {
    await Haptics.vibrate(); //300ms by default, no need to add duration options
  }

  async fireStaticVibrate1500() {
    await Haptics.vibrate({
      duration: 1500, //with 1500 duration option
    });
  }

  async fireStaticVibrate10000() {
    await Haptics.vibrate({
      duration: 10000,
    });
  }

  /*---------------------
  │ SEMI-DYNAMIC VIBRATE
  ---------------------*/
  async fireVibrate(timeNaNakaSetSaHTML: number) {
    await Haptics.vibrate({
      duration: timeNaNakaSetSaHTML,
    });
  }

  /*---------------
  │ DYNAMIC VIBRATE
  ----------------*/
  myCustomDuration = 300;
  nakaBukasBa = false; //ion-alert
  myHeader!: string;
  myMessage!: string;

  checkMunaYungInput(setNaDuration: number) {
    if (setNaDuration > 1000) {
      this.warningNotification(); // call warningNotification method
      this.nakaBukasBa = true;
      this.myHeader = 'Oops!';
      this.myMessage =
        'Your duration is too long! Max duration is 1000 ms only.';
    } else if (setNaDuration == null || setNaDuration == 0) {
      this.errorNotification(); // call errorNotification method
      this.nakaBukasBa = true;
      this.myHeader = 'Yay!';
      this.myMessage = 'It must have a valid duration.';
    }
  }

  didDismiss() {
    this.nakaBukasBa = false;
    this.myCustomDuration = 300;
  }

  // actual vibration
  async dynamicVibrate(x: number) {
    try {
      await Haptics.vibrate({
        duration: x, //x:number represents setNaDuration in checkMunaYungInput parameter
      });
      console.log(`Vibs @ ${x} ms`);
    } catch (error) {
      console.log('LOL! Vibrator is not vibrating ', error);
    }
  }

  /*--------------------
  │ STATIC NOTIFICATION
  ---------------------*/
  // I used this also in ion-alert (Dynamic Vibrate) when user input > 1000
  async warningNotification() {
    await Haptics.notification({
      type: NotificationType.Warning,
    });
  }

  // I used this also in ion-alert (Dynamic Vibrate) when user input = null (empty) or 0
  async errorNotification() {
    await Haptics.notification({
      type: NotificationType.Error,
    });
  }

  async successNotification() {
    await Haptics.notification({
      type: NotificationType.Success,
    });
  }

  /*--------------------
  │ STATIC NOTIFICATION
  ---------------------*/
  TypeNgNotif = NotificationType; //declaration
  async dynamicNotification(anongTypeAngNais: NotificationType) {
    await Haptics.notification({
      type: anongTypeAngNais,
    });
  }
}
