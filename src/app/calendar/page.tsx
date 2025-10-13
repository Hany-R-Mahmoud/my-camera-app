"use client";

import { useRouter } from "next/navigation";
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonButtons,
  IonIcon,
} from "@ionic/react";
import { arrowBackOutline, homeOutline } from "ionicons/icons";
import CalendarComponent from "../../components/calendar-component";
import IonicPageWrapper from "@/components/ionic-page-wrapper";

export default function Calendar() {
  const router = useRouter();

  return (
    <IonicPageWrapper>
      <IonPage>
        <IonHeader>
          <IonToolbar>
            <IonButtons slot="start">
              <IonButton fill="clear" onClick={() => router.back()}>
                <IonIcon icon={arrowBackOutline} />
              </IonButton>
            </IonButtons>
            <IonTitle>Calendar</IonTitle>
            <IonButtons slot="end">
              <IonButton fill="clear" onClick={() => router.push("/")}>
                <IonIcon icon={homeOutline} />
              </IonButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>

        <IonContent fullscreen className="ion-padding">
          <CalendarComponent />
        </IonContent>
      </IonPage>
    </IonicPageWrapper>
  );
}
