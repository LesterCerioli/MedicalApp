"use client";

import React, { useState } from "react";
import * as S from "./styles";

interface Appointment {
  id: number;
  patientName: string;
  date: string;
  time: string;
  doctor: string;
  specialty: string;
}

interface AppointmentFilterProps {
  appointments?: Appointment[];
}

const AppointmentFilter: React.FC<AppointmentFilterProps> = ({ 
  appointments = [] 
}) => {
  const [filterDate, setFilterDate] = useState<string>("");
  const [filteredAppointments, setFilteredAppointments] = useState<Appointment[]>([]);
  const [hasSearched, setHasSearched] = useState(false);

  // Sample data if no appointments prop is provided
  const defaultAppointments: Appointment[] = [
    {
      id: 1,
      patientName: "Filipe Camarão de Lima",
      date: "2024/12/01",
      time: "10:30",
      doctor: "Dr. João",
      specialty: "Cardiologista"
    },
    {
      id: 2,
      patientName: "Ana Lucia da Silva",
      date: "2024/12/01",
      time: "10:30",
      doctor: "Dr. João",
      specialty: "Cardiologista"
    },
    {
      id: 3,
      patientName: "Flavio de Oliveira Lima",
      date: "2024/12/01",
      time: "10:30",
      doctor: "Dr. João",
      specialty: "Cardiologista"
    },
    {
      id: 4,
      patientName: "Carlos Rodrigues Pereira",
      date: "2024/12/02",
      time: "09:00",
      doctor: "Dr. Carlos",
      specialty: "Ortopedista"
    },
    {
      id: 5,
      patientName: "Maria Fernanda Costa",
      date: "2024/12/03",
      time: "14:00",
      doctor: "Dra. Maria",
      specialty: "Dermatologista"
    }
  ];

  const allAppointments = appointments.length > 0 ? appointments : defaultAppointments;

  const handleFilter = () => {
    setHasSearched(true);
    
    if (!filterDate.trim()) {
      setFilteredAppointments(allAppointments);
      return;
    }

    const filtered = allAppointments.filter((appointment) => {
      const normalizedFilterDate = filterDate.trim().replace(/\\/g, "/");
      return appointment.date === normalizedFilterDate;
    });

    setFilteredAppointments(filtered);
  };

  const handleClearFilter = () => {
    setFilterDate("");
    setFilteredAppointments([]);
    setHasSearched(false);
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    value = value.replace(/\\/g, "/");
    value = value.replace(/[^0-9/]/g, "");
    setFilterDate(value);
  };

  const formatDateDisplay = (dateString: string) => {
    if (!dateString) return "";
    const parts = dateString.split("/");
    if (parts.length === 3) {
      return `${parts[0]}/${parts[1].padStart(2, "0")}/${parts[2].padStart(2, "0")}`;
    }
    return dateString;
  };

  return (
    <S.FilterContainer>
      <S.FilterHeader>
        <h2>Filter Appointments</h2>
      </S.FilterHeader>
      
      <S.FilterControls>
        <S.InputContainer>
          <S.Label>Date (yyyy/mm/d):</S.Label>
          <S.Input
            type="text"
            value={filterDate}
            onChange={handleDateChange}
            placeholder="2024/12/01"
            maxLength={10}
          />
        </S.InputContainer>
        
        <S.ButtonContainer>
          <S.ConfirmButton onClick={handleFilter}>
            Search
          </S.ConfirmButton>
          <S.CancelButton onClick={handleClearFilter}>
            Clear
          </S.CancelButton>
        </S.ButtonContainer>
      </S.FilterControls>

      {hasSearched && (
        <S.ResultsContainer>
          <S.ResultsHeader>
            <h3>
              {filteredAppointments.length > 0 
                ? `${filteredAppointments.length} appointment(s) found` 
                : "No appointments found for this date"
              }
            </h3>
            {filterDate && (
              <S.FilterInfo>
                Filter: {formatDateDisplay(filterDate)}
              </S.FilterInfo>
            )}
          </S.ResultsHeader>

          {filteredAppointments.length > 0 && (
            <S.AppointmentsList>
              {filteredAppointments.map((appointment) => (
                <S.AppointmentCard key={appointment.id}>
                  <S.AppointmentHeader>
                    <S.PatientName>{appointment.patientName}</S.PatientName>
                    <S.AppointmentDate>{appointment.date}</S.AppointmentDate>
                  </S.AppointmentHeader>
                  
                  <S.AppointmentDetails>
                    <S.DetailRow>
                      <S.DetailLabel>Time:</S.DetailLabel>
                      <S.DetailValue>{appointment.time}</S.DetailValue>
                    </S.DetailRow>
                    <S.DetailRow>
                      <S.DetailLabel>Doctor:</S.DetailLabel>
                      <S.DetailValue>{appointment.doctor}</S.DetailValue>
                    </S.DetailRow>
                    <S.DetailRow>
                      <S.DetailLabel>Specialty:</S.DetailLabel>
                      <S.DetailValue>{appointment.specialty}</S.DetailValue>
                    </S.DetailRow>
                  </S.AppointmentDetails>
                </S.AppointmentCard>
              ))}
            </S.AppointmentsList>
          )}
        </S.ResultsContainer>
      )}
    </S.FilterContainer>
  );
};

export default AppointmentFilter;