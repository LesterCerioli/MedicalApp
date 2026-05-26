"use client";
import { Checkbox, Description, ItemContainer, Time } from "./styles";


const activityTranslations = {
  activities: {
    administerMedication: "Administrar medicação",
    changeBandages: "Trocar curativos",
    monitorVitals: "Monitorar sinais vitais",
    assistMobility: "Auxiliar na mobilidade",
    recordObservations: "Registrar observações",
    hygieneCare: "Realizar cuidados de higiene",
    preparePatient: "Preparar paciente para procedimento",
    nedicalappointmentschedulling: "Medical Appointments Schedulling"
  },
  time: {
    morning: "Turno da manhã",
    afternoon: "Turno da tarde",
    evening: "Turno da noite",
    night: "Plantão noturno"
  }
} as const;

// Extract the literal types from translations
type ActivityType = keyof typeof activityTranslations["activities"];
type TimeOfDay = keyof typeof activityTranslations["time"];

// Define the props interface
interface ActivityItemProps {
  description: ActivityType;
  time: TimeOfDay;
  completed: boolean;
  onToggle?: () => void;
}

export default function ActivityItem({
  description,
  time,
  completed,
  onToggle
}: ActivityItemProps) {
  return (
    <ItemContainer>
      <Checkbox
        type="checkbox"
        checked={completed}
        onChange={onToggle}
      />
      <Description $completed={completed}>
        {activityTranslations.activities[description]}
      </Description>
      <Time>
        {activityTranslations.time[time]}
      </Time>
    </ItemContainer>
  );
}
export type { ActivityType, TimeOfDay, ActivityItemProps };