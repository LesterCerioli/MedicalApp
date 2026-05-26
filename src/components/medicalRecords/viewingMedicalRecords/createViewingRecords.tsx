"use client";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import Link from 'next/link'; // Import Link
import * as S from "./styles";
// import AddMedicalRecord from "../../addMedicalRecord/addMedicalRecord"; // To be removed or refactored
import { ChevronLeft, ChevronRight } from 'lucide-react';
// import LaboratoryModule from '../../laboratoryModule/laboratoryModule'; // To be removed or refactored
// import CreateNewAppointmentButton from "../button-create-appointment/createAppointmentButton"; // To be removed or refactored

import { PatientRecordV2 } from "../../../types/medicalRecords";
// import { mockPatientDataV2 } from "../../../data/mockPatients"; // No longer directly used
import { getAllPatients } from "../../../data/mockPatients"; // Import the service function


// Debounce function (can be moved to a utils file later)
const debounce = <F extends (...args: any[]) => any>(func: F, waitFor: number) => {
  let timeout: ReturnType<typeof setTimeout> | null = null;
  const debounced = (...args: Parameters<F>): Promise<ReturnType<F>> => {
    return new Promise((resolve) => {
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(() => resolve(func(...args)), waitFor);
    });
  };
  debounced.cancel = () => { if (timeout) clearTimeout(timeout); };
  return debounced;
};

const MedicalRecords: React.FC = () => {
  const [records, setRecords] = useState<PatientRecordV2[]>([]);
  const [filteredRecords, setFilteredRecords] = useState<PatientRecordV2[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filterPatientName, setFilterPatientName] = useState(""); // Renamed for clarity
  const [filterPatientId, setFilterPatientId] = useState(""); // Renamed for clarity
  // const [sortField, setSortField] = useState<keyof PatientRecordV2>("patientName"); // Adjusted for new type
  // const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [showDescriptions, setShowDescriptions] = useState(false); // Kept for now, might be removed if not used

  // Editing and AddNew functionality is being simplified/removed for this step
  // const [editingRecord, setEditingRecord] = useState<PatientRecordV2 | null>(null);
  // const [showAddForm, setShowAddForm] = useState(false);
  // const [selectedPatient, setSelectedPatient] = useState<any | null>(null); // Type would need update

  const [currentPage, setCurrentPage] = useState(1);
  const recordsPerPage = 10;

  useEffect(() => {
    fetchMedicalRecords();
  }, []);

  const fetchMedicalRecords = async () => {
    try {
      setLoading(true);
      const data = await getAllPatients(); // Use the service function
      setRecords(data);
      setFilteredRecords(data); // Initially show all
    } catch (err) {
      console.error("Error fetching medical records:", err); // Log the actual error
      setError('Error for find medical records. Please, try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleFilter = useCallback(() => {
    let tempRecords = records;
    if (filterPatientName) {
      tempRecords = tempRecords.filter(record =>
        record.patientName.toLowerCase().includes(filterPatientName.toLowerCase())
      );
    }
    if (filterPatientId) {
      tempRecords = tempRecords.filter(record =>
        record.patientId.toLowerCase().includes(filterPatientId.toLowerCase())
      );
    }
    setFilteredRecords(tempRecords);
    setShowDescriptions(filterPatientName.length > 0 || filterPatientId.length > 0); // Show if any filter is active
    setCurrentPage(1);
  }, [records, filterPatientName, filterPatientId]);

  const debouncedHandleFilter = useMemo(
    () => debounce(handleFilter, 300),
    [handleFilter]
  );

  useEffect(() => {
    // Trigger filter when filter inputs change
    debouncedHandleFilter();
    return () => debouncedHandleFilter.cancel();
  }, [filterPatientName, filterPatientId, debouncedHandleFilter]);


  // Simplified sorting - can be expanded later
  // const handleSort = (field: keyof PatientRecordV2) => {
  //   setSortField(field);
  //   setSortOrder(sortOrder === "asc" ? "desc" : "asc");
  //   const sorted = [...filteredRecords].sort((a, b) => {
  //     // Basic sort, needs to handle different data types if expanded
  //     if (a[field]! < b[field]!) return sortOrder === "asc" ? -1 : 1;
  //     if (a[field]! > b[field]!) return sortOrder === "asc" ? 1 : -1;
  //     return 0;
  //   });
  //   setFilteredRecords(sorted);
  // };

  const indexOfLastRecord = currentPage * recordsPerPage;
  const indexOfFirstRecord = indexOfLastRecord - recordsPerPage;
  const currentRecords = filteredRecords.slice(indexOfFirstRecord, indexOfLastRecord);

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo(0, 0);
  };

  // Simplified MobileRecordCard
  const MobileRecordCard: React.FC<{ record: PatientRecordV2 }> = ({ record }) => (
    <S.MobileCard>
      <S.MobileCardHeader>
        <Link href={`/viewingMedicalRecords/${record.patientId}`} passHref>
          <S.MobileCardTitleLink>{record.patientName}</S.MobileCardTitleLink>
        </Link>
        <S.MobileCardSubtitle>ID: {record.patientId}</S.MobileCardSubtitle>
      </S.MobileCardHeader>
      <S.MobileCardContent>
        <S.MobileCardItem>
          <S.MobileCardLabel>Date of Birth:</S.MobileCardLabel>
          <S.MobileCardValue>{new Date(record.dateOfBirth).toLocaleDateString()}</S.MobileCardValue>
        </S.MobileCardItem>
        <S.MobileCardItem>
          <S.MobileCardLabel>Gender:</S.MobileCardLabel>
          <S.MobileCardValue>{record.gender}</S.MobileCardValue>
        </S.MobileCardItem>
        <S.MobileCardItem>
          <S.MobileCardLabel>Age:</S.MobileCardLabel>
          <S.MobileCardValue>{record.age}</S.MobileCardValue>
        </S.MobileCardItem>
      </S.MobileCardContent>
      {/* Edit button removed for now */}
    </S.MobileCard>
  );


  if (loading) return <S.LoadingMessage>Loading medical records...</S.LoadingMessage>;
  if (error) return <S.GlobalErrorMessage>{error}</S.GlobalErrorMessage>;

  // AddMedicalRecord form is removed for this step
  // if (showAddForm) { ... }

  return (
    <S.Container>
      {/* The LaboratoryModule is removed for this step to simplify focus */}
      {/* <div style={{ display: 'flex', width: '100%' }}> ... </div> */}

      <S.FormWrapper $isExpanded={filterPatientName.length > 0 || filterPatientId.length > 0}>
        <S.Header>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <S.Title>Medical Records</S.Title>
            {/* Add New Record button functionality deferred */}
          </div>
          <S.FilterContainer>
            <S.InputGroup>
              <S.Label>Patient Name:</S.Label> {/* Corrected "Paciente" */}
              <S.Input
                type="text"
                value={filterPatientName}
                onChange={(e) => setFilterPatientName(e.target.value)}
                placeholder="Enter patient name"
              />
            </S.InputGroup>
            <S.InputGroup>
              <S.Label>Patient ID:</S.Label> {/* Changed from SSN to Patient ID */}
              <S.Input
                type="text"
                value={filterPatientId}
                onChange={(e) => setFilterPatientId(e.target.value)}
                placeholder="Enter patient ID"
              />
            </S.InputGroup>
          </S.FilterContainer>
        </S.Header>

        {/* Editing form container removed for this step */}
        {/* {isEditing && editingRecord && ( <S.EditFormContainer> ... </S.EditFormContainer> )} */}

        {/* Table display section */}
        {/* {!isEditing && ( */}
          <S.TableWrapper $showDescriptions={showDescriptions}> {/* $showDescriptions might be removed if not used */}
            <S.DesktopView>
              {(filterPatientName.length > 0 || filterPatientId.length > 0) && currentRecords.length > 0 ? (
                <S.Table>
                  <S.TableHeader>
                    <S.TableRow>
                      <S.TableHeaderCell>Name</S.TableHeaderCell>
                      <S.TableHeaderCell>Patient ID</S.TableHeaderCell>
                      <S.TableHeaderCell>Birth Date</S.TableHeaderCell>
                      <S.TableHeaderCell>Gender</S.TableHeaderCell>
                      <S.TableHeaderCell>Age</S.TableHeaderCell>
                      {/* Actions column removed for now */}
                    </S.TableRow>
                  </S.TableHeader>
                  <S.TableBody>
                    {currentRecords.map((record) => (
                      <S.TableRow key={record.patientId}>
                        <S.TableCell> {/* Was S.ClickableTableCell, ensure styling is appropriate or use S.ClickableTableCell if it's just for style */}
                          <Link href={`/viewingMedicalRecords/${record.patientId}`} passHref>
                            <S.NavigationLink>{record.patientName}</S.NavigationLink>
                          </Link>
                        </S.TableCell>
                        <S.TableCell>{record.patientId}</S.TableCell>
                        <S.TableCell>{new Date(record.dateOfBirth).toLocaleDateString()}</S.TableCell>
                        <S.TableCell>{record.gender}</S.TableCell>
                        <S.TableCell>{record.age}</S.TableCell>
                        {/* Edit button cell removed */}
                      </S.TableRow>
                    ))}
                  </S.TableBody>
                </S.Table>
              ) : ( (filterPatientName.length > 0 || filterPatientId.length > 0) &&
                  <S.EmptyMessage>No medical records found.</S.EmptyMessage>
                // Optionally, show all records by default if no filter is active, or a prompt to search
                // For now, records only show if a filter is active
              )}
            </S.DesktopView>
            <S.MobileView>
              {(filterPatientName.length > 0 || filterPatientId.length > 0) && currentRecords.length > 0 ? (
                currentRecords.map((record) => (
                  <MobileRecordCard key={record.patientId} record={record} />
                ))
              ) : ( (filterPatientName.length > 0 || filterPatientId.length > 0) &&
                <S.EmptyMessage>No medical records found.</S.EmptyMessage>
              )}
            </S.MobileView>
          </S.TableWrapper>
        {/* )} */}

        {/* Pagination - kept as it's useful */}
        {filteredRecords.length > recordsPerPage && (
          <S.PaginationContainer>
            <S.PaginationButton onClick={() => paginate(currentPage - 1)} disabled={currentPage === 1}>
              <ChevronLeft size={20} />
            </S.PaginationButton>
            {Array.from({ length: Math.ceil(filteredRecords.length / recordsPerPage) }, (_, i) => (
              <S.PageNumberButton
                key={i + 1}
                onClick={() => paginate(i + 1)}
                $isActive={currentPage === i + 1}
              >
                {i + 1}
              </S.PageNumberButton>
            ))}
            <S.PaginationButton onClick={() => paginate(currentPage + 1)} disabled={currentPage === Math.ceil(filteredRecords.length / recordsPerPage)}>
              <ChevronRight size={20} />
            </S.PaginationButton>
          </S.PaginationContainer>
        )}
      </S.FormWrapper>
      {/* LaboratoryModule removed for this step */}
    </S.Container>
  );
};

export default MedicalRecords;