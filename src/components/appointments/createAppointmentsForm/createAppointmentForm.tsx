"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import * as S from "./styles";
import axios from "axios";

interface Doctor {
  id: string;
  full_name: string;
  specialization: string;
  crm_registry: string | null;
}

const CreateAppointmentsForm: React.FC = () => {
  const [patientName, setPatientName] = useState<string>("");
  const [userEmail, setUserEmail] = useState<string>(""); 
  const [organization_name, setOrganizationName] = useState<string>("");
  const [selectedDate, setSelectedDate] = useState<string>(""); // armazenado como yyyy-MM-dd
  const [dateInput, setDateInput] = useState<string>("");        // exibido como yyyy/mm/dd
  const [time, setTime] = useState<string>("");                  // armazenado como HH:mm (24h)
  const [timeInput, setTimeInput] = useState<string>("");        // exibido como hh:mm AM/PM
  const [selectedDoctor, setSelectedDoctor] = useState<string>("");
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>("");
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>("");
  const [searchDoctor, setSearchDoctor] = useState<string>("");
  const [searchSpecialty, setSearchSpecialty] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [isLoadingOrg, setIsLoadingOrg] = useState<boolean>(false);
  const [orgError, setOrgError] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const [showSuccessToast, setShowSuccessToast] = useState<boolean>(false);
  const [successMessage, setSuccessMessage] = useState<string>("");
    
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [isLoadingDoctors, setIsLoadingDoctors] = useState<boolean>(false);
  const [doctorsError, setDoctorsError] = useState<string>("");
  
  const [errors, setErrors] = useState({
    patientName: "",
    userEmail: "", 
    organization_name: "",
    selectedSpecialty: "",
    date: "",
    time: "",
    selectedDoctor: "",
    notes: "",
  });

  // ===== Helpers de data e hora (sem biblioteca) =====

  // Recebe o que o usuário digita e formata como yyyy/mm/dd.
  // Mantém selectedDate em yyyy-MM-dd quando a data está completa.
  const handleDateChange = (raw: string) => {
    const digits = raw.replace(/\D/g, "").slice(0, 8); // yyyymmdd
    let display = digits;
    if (digits.length > 6) {
      display = `${digits.slice(0, 4)}/${digits.slice(4, 6)}/${digits.slice(6, 8)}`;
    } else if (digits.length > 4) {
      display = `${digits.slice(0, 4)}/${digits.slice(4, 6)}`;
    }
    setDateInput(display);

    if (digits.length === 8) {
      setSelectedDate(`${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}`);
    } else {
      setSelectedDate("");
    }
    setErrors((prev) => ({ ...prev, date: "" }));
  };

  // Converte "02:00 PM" -> "14:00" (24h). Retorna "" se inválido.
  const parseTimeTo24 = (display: string): string => {
    const m = display.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
    if (!m) return "";
    let h = parseInt(m[1], 10);
    const min = m[2];
    const ap = m[3].toUpperCase();
    if (h < 1 || h > 12 || parseInt(min, 10) > 59) return "";
    if (ap === "PM" && h !== 12) h += 12;
    if (ap === "AM" && h === 12) h = 0;
    return `${String(h).padStart(2, "0")}:${min}`;
  };

  // Formata o que o usuário digita para o padrão hh:mm AM/PM.
  const handleTimeChange = (raw: string) => {
    // separa dígitos e a parte AM/PM
    const upper = raw.toUpperCase();
    const ap = upper.includes("P") ? "PM" : upper.includes("A") ? "AM" : "";
    const digits = upper.replace(/[^\d]/g, "").slice(0, 4); // hhmm

    let display = digits;
    if (digits.length > 2) {
      display = `${digits.slice(0, 2)}:${digits.slice(2, 4)}`;
    }
    if (ap) {
      display = `${display} ${ap}`;
    }
    setTimeInput(display);

    const parsed = parseTimeTo24(display);
    setTime(parsed);
    setErrors((prev) => ({ ...prev, time: "" }));
  };

  // ===================================================
  
  useEffect(() => {
    if (showSuccessToast) {
      const timer = setTimeout(() => {
        setShowSuccessToast(false);
        setSuccessMessage("");
      }, 5000); // 5 seconds
      return () => clearTimeout(timer);
    }
  }, [showSuccessToast]);
  
  useEffect(() => {
    const fetchDoctors = async () => {
      if (!organization_name || !selectedSpecialty) {
        setDoctors([]);
        return;
      }

      setIsLoadingDoctors(true);
      setDoctorsError("");

      try {
        const response = await axios.get("/api/doctors", {
          params: {
            organization_name,
            specialization: selectedSpecialty,
            page: 1,
            size: 100,
          },
        });

        if (response.data.doctors && response.data.doctors.length > 0) {
          setDoctors(response.data.doctors);
          setDoctorsError("");
        } else {
          setDoctors([]);
          setDoctorsError("No doctors found for this specialty");
        }
      } catch (error: any) {
        console.error("Error fetching doctors:", error);
        setDoctors([]);
        if (error.response?.status === 404) {
          setDoctorsError("No doctors available for this specialty");
        } else {
          setDoctorsError("Failed to load doctors. Please try again.");
        }
      } finally {
        setIsLoadingDoctors(false);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchDoctors();
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [organization_name, selectedSpecialty]);

  const filteredDoctors = useMemo(() => {
    if (!searchDoctor.trim()) return doctors;
    return doctors.filter((doctor) =>
      doctor.full_name.toLowerCase().includes(searchDoctor.toLowerCase())
    );
  }, [doctors, searchDoctor]);

  useEffect(() => {
    setSelectedDoctor("");
    setSelectedDoctorId("");
    setSearchDoctor("");
  }, [selectedSpecialty]);

  useEffect(() => {
    for (let i = 0; i < sessionStorage.length; i++) {
      const key = sessionStorage.key(i);
      if (key) {
        console.log(`Key: "${key}" =`, sessionStorage.getItem(key));
      }
    }
        
    const storedUserName = sessionStorage.getItem("userName");
    const storedUserEmail = sessionStorage.getItem("userEmail");
      
    if (storedUserName) {
      setPatientName(storedUserName);
    }
    
    if (storedUserEmail) {
      setUserEmail(storedUserEmail);
    } else {
      console.warn("⚠️ No email found in sessionStorage with key 'userEmail'");
    }
  }, []);
    
  useEffect(() => {
    const fetchOrganizationName = async () => {
      if (!userEmail || userEmail.trim() === "") {
        setOrganizationName("");
        setOrgError("");
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(userEmail)) {
        console.log("❌ Invalid email format:", userEmail);
        setOrgError("Invalid email format");
        setOrganizationName("");
        return;
      }
      
      setIsLoadingOrg(true);
      setOrgError("");

      try {
        const url = `/api/organizations?email=${encodeURIComponent(userEmail)}`;
        console.log("🌐 Fetching from:", url);
        
        const response = await axios.get(url);
        console.log("📡 API Response status:", response.status);
        console.log("📡 API Response data:", JSON.stringify(response.data, null, 2));
        
        if (response.data.success && response.data.data) {
          console.log("🏥 Setting organization name to:", response.data.data.organization_name);
          setOrganizationName(response.data.data.organization_name);
          setOrgError("");
        } else {
          console.log("❌ No organization data in response");
          setOrganizationName("");
          setOrgError("Organization not found for this email");
        }
      } catch (error: any) {
        console.error("❌ Fetch error:", error);
        console.error("Response status:", error.response?.status);
        console.error("Response data:", error.response?.data);
        
        if (error.response?.status === 401) {
          setOrgError("Authentication failed. Please refresh the page.");
        } else if (error.response?.status === 404) {
          setOrgError("No organization found for this email");
        } else {
          setOrgError("Failed to load organization. Please try again.");
        }
        setOrganizationName("");
      } finally {
        setIsLoadingOrg(false);
      }
    };

    const timeoutId = setTimeout(() => {
      if (userEmail && userEmail.trim() !== "") {
        fetchOrganizationName();
      }
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [userEmail]);

  const specialties = [
    "Cardiology",
    "Dermatology",
    "Emergency Medicine",
    "Endocrinology",
    "Family Medicine",
    "Gastroenterology",
    "General Internal Medicine",
    "Geriatric Medicine",
    "Hematology",
    "Hepatology",
    "Infectious Diseases",
    "Nephrology",
    "Neurology",
    "Neurosurgery",
    "Obstetrics and Gynecology (OB/GYN)",
    "Oncology",
    "Ophthalmology",
    "Orthopedic Surgery",
    "Otorhinolaryngology (ENT)",
    "Palliative Medicine",
    "Pathology",
    "Pediatrics",
    "Physical Medicine and Rehabilitation",
    "Preventive Medicine",
    "Psychiatry",
    "Pulmonology (Respiratory Medicine)",
    "Radiology",
    "Rheumatology",
    "Sports Medicine",
    "Surgery (General)",
    "Urology",
  ];

  const validateForm = () => {
    const newErrors = {
      patientName: patientName.trim() ? "" : "Fill this field",
      userEmail: userEmail.trim() ? "" : "Fill this field", 
      organization_name: organization_name.trim() ? "" : "Fill this field",
      selectedSpecialty: selectedSpecialty.trim() ? "" : "Fill this field",
      date: selectedDate ? "" : "Fill this field",
      time: time ? "" : "Fill this field",
      selectedDoctor: selectedDoctor ? "" : "Fill this field",
      notes: "",
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error !== "");
  };

  const handleSubmit = async () => {
    if (validateForm()) {
      const dateTime = new Date(`${selectedDate}T${time}`).toISOString();
      
      const data = {
        organization_name: organization_name,
        patient_name: patientName,
        doctor_name: selectedDoctor,
        user_email: userEmail,
        specialization: selectedSpecialty,
        date_time: dateTime,
        notes: notes || "", 
      };
      
      console.log("📝 Submitting appointment to API:", data);
      
      setIsSubmitting(true);
      
      try {
        const response = await axios.post("/api/appointments", data, {
          headers: { "Content-Type": "application/json" },
        });
        
        console.log("✅ Success:", response.data);
        
        // Show success toast instead of alert
        setSuccessMessage("Appointment scheduled successfully! Check your email.");
        setShowSuccessToast(true);
        
        resetForm();
      } catch (error: any) {
        console.error("❌ Submit error:", error);
        
        let errorMessage = "Failed to schedule appointment. Please try again.";
        if (error.response?.data?.error) {
          errorMessage = error.response.data.error;
        } else if (error.response?.data?.details) {
          errorMessage = error.response.data.details;
        }
        
        alert(`Error: ${errorMessage}`);
      } finally {
        setIsSubmitting(false);
      }
    } else {
      console.log("❌ Form validation failed");
      console.log("Current errors:", errors);
    }
  };

  const handleCancel = () => {
    resetForm();
  };

  const resetForm = () => {
    const storedUserName = sessionStorage.getItem("userName");
    const storedUserEmail = sessionStorage.getItem("userEmail");
    setPatientName(storedUserName || "");
    setUserEmail(storedUserEmail || "");
    setOrganizationName("");
    setSelectedDate("");
    setDateInput("");
    setTime("");
    setTimeInput("");
    setSelectedDoctor("");
    setSelectedDoctorId("");
    setSelectedSpecialty("");
    setSearchDoctor("");
    setSearchSpecialty("");
    setNotes("");
    setOrgError("");
    setDoctors([]);
    setErrors({
      patientName: "",
      userEmail: "", 
      organization_name: "",
      selectedSpecialty: "",
      date: "",
      time: "",
      selectedDoctor: "",
      notes: "",
    });
  };

  const handleSelectDoctor = (doctor: Doctor) => {
    setSelectedDoctor(doctor.full_name);
    setSelectedDoctorId(doctor.id);
    setSearchDoctor(doctor.full_name);
    setErrors({ ...errors, selectedDoctor: "" });
  };

  const filteredSpecialties = specialties.filter((spec) =>
    spec.toLowerCase().includes(searchSpecialty.toLowerCase())
  );

  return (
    <S.OuterContainer>
      {/* Success Toast */}
      {showSuccessToast && (
        <S.SuccessToast>
          ✅ {successMessage}
        </S.SuccessToast>
      )}
      
      <S.CalendarContainer
        style={{
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          padding: "20px",
          paddingTop: "4rem",
        }}
      >
        <S.TopTabs>
          <S.SideTab />
          <S.CenterTab />
          <S.SideTab />
        </S.TopTabs>

        <S.FormContainer
          style={{
            position: "relative",
            top: "auto",
            left: "auto",
            transform: "none",
            marginTop: "20px",
            width: "100%",
            maxWidth: "400px",
          }}
        >
          <S.FormHeader>Scheduling</S.FormHeader>

          <S.InputContainer>
            <S.Input
              placeholder="Patient Name"
              value={patientName}
              onChange={(e) => {
                setPatientName(e.target.value);
                setErrors({ ...errors, patientName: "" });
              }}
              style={{ borderColor: errors.patientName ? "red" : "#ccc" }}
            />
            {errors.patientName && (
              <S.ErrorText>{errors.patientName}</S.ErrorText>
            )}
          </S.InputContainer>

          <S.InputContainer>
            <S.Input
              type="email"
              placeholder="User Email"
              value={userEmail}
              onChange={(e) => {
                setUserEmail(e.target.value);
                setErrors({ ...errors, userEmail: "" });
                setOrgError("");
              }}
              style={{ borderColor: errors.userEmail ? "red" : "#ccc" }}
            />
            {errors.userEmail && (
              <S.ErrorText>{errors.userEmail}</S.ErrorText>
            )}
          </S.InputContainer>

          <S.InputContainer>
            <S.Input
              type="text"
              placeholder="Hospital Name"
              value={organization_name}
              onChange={(e) => {
                setOrganizationName(e.target.value);
                setErrors({ ...errors, organization_name: "" });
              }}
              style={{ 
                borderColor: errors.organization_name ? "red" : "#ccc",
                backgroundColor: isLoadingOrg ? "#f0f0f0" : "white"
              }}
              readOnly={!!organization_name || isLoadingOrg}
            />
            {isLoadingOrg && (
              <S.LoadingText>Loading organization...</S.LoadingText>
            )}
            {orgError && (
              <S.ErrorText>{orgError}</S.ErrorText>
            )}
            {organization_name && !isLoadingOrg && !orgError && (
              <S.SuccessText>✓ Organization loaded successfully</S.SuccessText>
            )}
            {errors.organization_name && (
              <S.ErrorText>{errors.organization_name}</S.ErrorText>
            )}
          </S.InputContainer>

          <S.InputContainer>
            <div style={{ position: "relative" }}>
              <S.Input
                type="text"
                value={searchSpecialty}
                onChange={(e) => {
                  setSearchSpecialty(e.target.value);
                  setSelectedSpecialty("");
                  setErrors({ ...errors, selectedSpecialty: "" });
                }}
                placeholder="Type specialty."
                style={{ borderColor: errors.selectedSpecialty ? "red" : "#ccc" }}
              />
              {errors.selectedSpecialty && (
                <S.ErrorText>{errors.selectedSpecialty}</S.ErrorText>
              )}
              {searchSpecialty && filteredSpecialties.length > 0 && (
                <S.Dropdown>
                  {filteredSpecialties.map((spec, index) => (
                    <S.DropdownItem
                      key={index}
                      onClick={() => {
                        setSelectedSpecialty(spec);
                        setSearchSpecialty(spec);
                        setErrors({ ...errors, selectedSpecialty: "" });
                      }}
                    >
                      {spec}
                    </S.DropdownItem>
                  ))}
                </S.Dropdown>
              )}
            </div>
            {selectedSpecialty && (
              <S.SelectedMedico>
                Specialty selected: {selectedSpecialty}
              </S.SelectedMedico>
            )}
          </S.InputContainer>

          <S.InputContainer>
            <div style={{ position: "relative" }}>
              <S.Input
                type="text"
                value={searchDoctor}
                onChange={(e) => {
                  setSearchDoctor(e.target.value);
                  setSelectedDoctor("");
                  setSelectedDoctorId("");
                  setErrors({ ...errors, selectedDoctor: "" });
                }}
                placeholder={isLoadingDoctors ? "Loading doctors..." : "Select or type doctor name."}
                style={{ borderColor: errors.selectedDoctor ? "red" : "#ccc" }}
                disabled={!selectedSpecialty || isLoadingDoctors}
              />
              {errors.selectedDoctor && (
                <S.ErrorText>{errors.selectedDoctor}</S.ErrorText>
              )}
              {doctorsError && (
                <S.ErrorText>{doctorsError}</S.ErrorText>
              )}
              {isLoadingDoctors && (
                <S.LoadingText>Loading doctors...</S.LoadingText>
              )}
              {!isLoadingDoctors && searchDoctor && filteredDoctors.length > 0 && !selectedDoctor && (
                <S.Dropdown>
                  {filteredDoctors.map((doctor) => (
                    <S.DropdownItem
                      key={doctor.id}
                      onClick={() => handleSelectDoctor(doctor)}
                    >
                      <strong>{doctor.full_name}</strong>
                      {doctor.crm_registry && <span> - CRM: {doctor.crm_registry}</span>}
                    </S.DropdownItem>
                  ))}
                </S.Dropdown>
              )}
              {!isLoadingDoctors && !doctorsError && selectedSpecialty && doctors.length === 0 && searchDoctor && (
                <S.ErrorText>No doctors found for this specialty</S.ErrorText>
              )}
            </div>
            {selectedDoctor && (
              <S.SelectedMedico>
                Doctor selected: {selectedDoctor}
              </S.SelectedMedico>
            )}
          </S.InputContainer>

          {/* DATE - input de texto, formato yyyy/mm/dd (sem biblioteca) */}
          <S.InputContainer>
            <S.Input
              type="text"
              inputMode="numeric"
              placeholder="yyyy/mm/dd"
              value={dateInput}
              onChange={(e) => handleDateChange(e.target.value)}
              style={{ borderColor: errors.date ? "red" : "#ccc" }}
            />
            {errors.date && <S.ErrorText>{errors.date}</S.ErrorText>}
          </S.InputContainer>

          {/* TIME - input de texto, formato 02:00 AM (sem biblioteca) */}
          <S.InputContainer>
            <S.Input
              type="text"
              placeholder="hh:mm AM/PM"
              value={timeInput}
              onChange={(e) => handleTimeChange(e.target.value)}
              style={{ borderColor: errors.time ? "red" : "#ccc" }}
            />
            {errors.time && <S.ErrorText>{errors.time}</S.ErrorText>}
          </S.InputContainer>

          <S.InputContainer>
            <S.Input
              as="textarea"
              placeholder="Notes (optional)"
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                setErrors({ ...errors, notes: "" });
              }}
              style={{ 
                borderColor: errors.notes ? "red" : "#ccc",
                minHeight: "80px",
                resize: "vertical",
                fontFamily: "inherit"
              }}
            />
            {errors.notes && (
              <S.ErrorText>{errors.notes}</S.ErrorText>
            )}
          </S.InputContainer>

          <S.ButtonContainer>
            <S.ConfirmButton onClick={handleSubmit} disabled={isSubmitting}>
              {isSubmitting ? "Scheduling..." : "Confirm"}
            </S.ConfirmButton>
            <S.CancelButton onClick={handleCancel} disabled={isSubmitting}>
              Cancel
            </S.CancelButton>
          </S.ButtonContainer>
        </S.FormContainer>
      </S.CalendarContainer>
    </S.OuterContainer>
  );
};

export default CreateAppointmentsForm;