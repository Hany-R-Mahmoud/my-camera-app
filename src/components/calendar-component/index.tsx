"use client";

import { useState, useEffect } from "react";
import { Capacitor } from "@capacitor/core";
import {
  CapacitorCalendar,
  Calendar as CalendarType,
  CalendarType as CalendarTypeEnum,
} from "@ebarooni/capacitor-calendar";
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonAlert,
  IonToast,
  IonSelect,
  IonSelectOption,
} from "@ionic/react";

// ✅ Use our own interface to avoid conflicts
interface CalendarItem {
  id: string;
  title: string;
  color?: string;
  type?: string;
}

interface EventOptions {
  title: string;
  location: string;
  startDate: number;
  endDate: number;
  isAllDay: boolean;
  calendarId?: string;
}

export default function CalendarComponent() {
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const [showCalendarList, setShowCalendarList] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [isClient, setIsClient] = useState(false);
  const [isNative, setIsNative] = useState(false);
  const [availableCalendars, setAvailableCalendars] = useState<CalendarItem[]>(
    []
  );
  const [selectedCalendarId, setSelectedCalendarId] = useState<string>("");

  useEffect(() => {
    setIsClient(true);
    setIsNative(Capacitor.isNativePlatform());
  }, []);

  const createCalendarEvent = async (eventData: {
    title: string;
    location: string;
  }) => {
    try {
      if (!Capacitor.isNativePlatform()) {
        // Web fallback - Open Google Calendar
        const startDate = new Date();
        const endDate = new Date(startDate.getTime() + 60 * 60 * 1000);

        const googleCalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
          eventData.title
        )}&location=${encodeURIComponent(eventData.location || "")}&dates=${
          startDate.toISOString().replace(/[-:]/g, "").split(".")[0]
        }Z/${endDate.toISOString().replace(/[-:]/g, "").split(".")[0]}Z`;

        window.open(googleCalUrl, "_blank");
        setToastMessage("🌐 Opened Google Calendar to create event");
        setShowToast(true);
        setShowCreateEvent(false);
        return;
      }

      const now = new Date();
      const oneHourLater = new Date(now.getTime() + 60 * 60 * 1000);

      const eventOptions: EventOptions = {
        title: eventData.title,
        location: eventData.location || "",
        startDate: now.getTime(),
        endDate: oneHourLater.getTime(),
        isAllDay: false,
      };

      if (selectedCalendarId) {
        eventOptions.calendarId = selectedCalendarId;
      }

      console.log("Creating event with options:", eventOptions);

      const result = await CapacitorCalendar.createEventWithPrompt(
        eventOptions
      );
      console.log("Event creation result:", result);

      setToastMessage("✅ Calendar event created successfully!");
      setShowToast(true);
      setShowCreateEvent(false);
    } catch (error) {
      console.error("Calendar event error:", error);

      let errorMessage = "Failed to create calendar event";

      if (error instanceof Error) {
        if (
          error.message.includes("denied") ||
          error.message.includes("permission")
        ) {
          errorMessage =
            "❌ Calendar permission denied. Please allow access when prompted.";
        } else if (error.message.includes("cancelled")) {
          errorMessage = "⚠️ Calendar creation was cancelled.";
        } else {
          errorMessage = `Calendar error: ${error.message}`;
        }
      }

      setToastMessage(errorMessage);
      setShowToast(true);
      setShowCreateEvent(false);
    }
  };

  const getCalendars = async () => {
    try {
      if (!Capacitor.isNativePlatform()) {
        setToastMessage(
          '📅 Calendar list only available on mobile. Use "Create Event" for web fallback.'
        );
        setShowToast(true);
        return;
      }

      console.log("Requesting calendar list...");

      const calendars = await CapacitorCalendar.listCalendars();
      console.log("Calendar list result:", calendars);

      if (calendars && calendars.result && Array.isArray(calendars.result)) {
        // ✅ FIXED: Handle the actual API response structure properly
        const calendarList: CalendarItem[] = calendars.result.map(
          (cal: CalendarType) => ({
            id: cal.id,
            title: cal.title || "Unnamed Calendar", // Remove cal.name as it doesn't exist
            color: cal.color || undefined,
            type: cal.type ? String(cal.type) : undefined, // Convert enum to string
          })
        );

        setAvailableCalendars(calendarList);

        if (calendarList.length > 0) {
          setShowCalendarList(true);
          setToastMessage(`✅ Found ${calendarList.length} calendar(s)!`);
        } else {
          setToastMessage("⚠️ No calendars found on this device");
        }
      } else {
        setToastMessage("❌ Unable to access calendar list");
      }

      setShowToast(true);
    } catch (error) {
      console.error("Calendar list error:", error);

      let errorMessage = "Failed to access calendars";

      if (error instanceof Error) {
        if (
          error.message.includes("denied") ||
          error.message.includes("permission")
        ) {
          errorMessage =
            "❌ Calendar permission denied. Please allow access when prompted.";
        } else {
          errorMessage = `Calendar access error: ${error.message}`;
        }
      }

      setToastMessage(errorMessage);
      setShowToast(true);
    }
  };

  if (!isClient) {
    return <div style={{ padding: "20px" }}>Loading calendar...</div>;
  }

  return (
    <>
      <IonCard>
        <IonCardHeader>
          <IonCardTitle>📱 Calendar Manager</IonCardTitle>
        </IonCardHeader>
        <IonCardContent>
          <p
            style={{
              color: isNative ? "#28a745" : "#007AFF",
              marginBottom: "15px",
              fontSize: "14px",
            }}
          >
            Platform:{" "}
            {isNative
              ? "📱 Mobile - Full calendar access"
              : "🌐 Web - Google Calendar fallback"}
          </p>

          {/* Calendar Selection (Mobile Only) */}
          {isNative && availableCalendars.length > 0 && (
            <IonSelect
              value={selectedCalendarId}
              placeholder="Choose Calendar (Optional)"
              onIonChange={(e) => setSelectedCalendarId(e.detail.value)}
              style={{ marginBottom: "15px" }}
            >
              <IonSelectOption value="">Default Calendar</IonSelectOption>
              {availableCalendars.map((cal) => (
                <IonSelectOption key={cal.id} value={cal.id}>
                  {cal.title}
                </IonSelectOption>
              ))}
            </IonSelect>
          )}

          <IonButton
            expand="block"
            fill="solid"
            onClick={() => setShowCreateEvent(true)}
            style={{ marginBottom: "10px" }}
          >
            📝 Create New Event
          </IonButton>

          <IonButton expand="block" fill="outline" onClick={getCalendars}>
            📋 {isNative ? "View Available Calendars" : "Check Web Fallback"}
          </IonButton>
        </IonCardContent>
      </IonCard>

      {/* Calendar List Modal */}
      <IonAlert
        isOpen={showCalendarList}
        onDidDismiss={() => setShowCalendarList(false)}
        header="📋 Available Calendars"
        message={`Found ${
          availableCalendars.length
        } calendar(s): ${availableCalendars
          .map((cal) => cal.title)
          .join(", ")}`}
        buttons={[
          {
            text: "Close",
            role: "cancel",
          },
        ]}
      />

      {/* Create Event Dialog */}
      <IonAlert
        isOpen={showCreateEvent}
        onDidDismiss={() => setShowCreateEvent(false)}
        header="📅 Create Calendar Event"
        message={
          isNative
            ? "Will request calendar permission if needed"
            : "Will open Google Calendar in browser"
        }
        inputs={[
          {
            name: "title",
            type: "text",
            placeholder: "Event Title (required)",
            attributes: { required: true },
          },
          {
            name: "location",
            type: "text",
            placeholder: "Location (optional)",
          },
        ]}
        buttons={[
          { text: "Cancel", role: "cancel" },
          {
            text: isNative ? "Create Event" : "Open Google Calendar",
            handler: (data) => {
              if (data.title?.trim()) {
                createCalendarEvent(data);
                return true;
              } else {
                setToastMessage("⚠️ Event title is required");
                setShowToast(true);
                return false;
              }
            },
          },
        ]}
      />

      <IonToast
        isOpen={showToast}
        onDidDismiss={() => setShowToast(false)}
        message={toastMessage}
        duration={4000}
        position="bottom"
      />
    </>
  );
}
