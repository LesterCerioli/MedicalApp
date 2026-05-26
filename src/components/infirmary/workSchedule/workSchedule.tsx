'use client';

import React, { useState } from "react";
import { FiEdit2, FiTrash2, FiPlus } from "react-icons/fi";
import {
  ScheduleContainer,
  ScheduleHeader,
  ScheduleTitle,
  ScheduleActions,
  ScheduleTable,
  TableHeader,
  TableRow,
  TableCell,
  ActionButton,
  AddButton,
  EmptyState,
  EditButton,
  DeleteButton,
  ScheduleForm,
  FormInput,
  FormSelect,
  FormButtonGroup,
  FormButton
} from './styles';

type Department = 'ICU' | 'Emergency' | 'Pediatrics' | 'Surgery' | 'General';
type Shift = 'Day Shift' | 'Night Shift' | 'Evening Shift' | 'Rotating';

interface Schedule {
  id: string;
  nurse: string;
  department: Department;
  date: string;
  shift: Shift;
  time: string;
}

interface WorkScheduleProps {
  schedules: Schedule[];
  onSchedulesChange: (updatedSchedules: Schedule[]) => void;
}

const WorkSchedule: React.FC<WorkScheduleProps> = ({ schedules, onSchedulesChange }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newSchedule, setNewSchedule] = useState<Omit<Schedule, 'id'>>({
    nurse: '',
    department: 'ICU',
    date: '',
    shift: 'Day Shift',
    time: ''
  });

  const departments: Department[] = ['ICU', 'Emergency', 'Pediatrics', 'Surgery', 'General'];
  const shifts: Shift[] = ['Day Shift', 'Night Shift', 'Evening Shift', 'Rotating'];

  const generateId = () => {
    return typeof window !== 'undefined' && crypto?.randomUUID 
      ? crypto.randomUUID()
      : Date.now().toString();
  };

  const validateTimeFormat = (time: string) => {
    const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9] - ([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
    return timeRegex.test(time);
  };

  const validateSchedule = (): boolean => {
    if (!newSchedule.nurse.trim()) {
      console.error("Nurse name is required");
      return false;
    }
    if (!newSchedule.date) {
      console.error("Date is required");
      return false;
    }
    if (!validateTimeFormat(newSchedule.time)) {
      console.error("Invalid time format. Use HH:MM - HH:MM");
      return false;
    }
    return true;
  };

  const handleAddSchedule = () => {
    if (!validateSchedule()) return;
    
    const scheduleToAdd: Schedule = {
      id: generateId(),
      ...newSchedule
    };
    onSchedulesChange([...schedules, scheduleToAdd]);
    resetForm();
  };

  const handleUpdateSchedule = () => {
    if (!editingId || !validateSchedule()) return;
    
    const updatedSchedules = schedules.map(schedule => 
      schedule.id === editingId ? { ...newSchedule, id: editingId } : schedule
    );
    onSchedulesChange(updatedSchedules);
    resetForm();
  };

  const handleDeleteSchedule = (id: string) => {
    if (window.confirm("Are you sure you want to delete this schedule?")) {
      onSchedulesChange(schedules.filter(schedule => schedule.id !== id));
    }
  };

  const handleEditSchedule = (schedule: Schedule) => {
    setEditingId(schedule.id);
    setNewSchedule({
      nurse: schedule.nurse,
      department: schedule.department,
      date: schedule.date,
      shift: schedule.shift,
      time: schedule.time
    });
  };

  const resetForm = () => {
    setNewSchedule({
      nurse: '',
      department: 'ICU',
      date: '',
      shift: 'Day Shift',
      time: ''
    });
    setIsAdding(false);
    setEditingId(null);
  };

  const formatDateSafe = (dateString: string) => {
    if (!dateString) return 'No date';
    try {
      const date = new Date(dateString);
      return isNaN(date.getTime()) 
        ? 'Invalid date' 
        : date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
          });
    } catch {
      return 'Invalid date';
    }
  };

  return (
    <ScheduleContainer>
      <ScheduleHeader>
        <ScheduleTitle>Nursing Work Schedule</ScheduleTitle>
        <ScheduleActions>
          {!isAdding && !editingId && (
            <AddButton 
              onClick={() => setIsAdding(true)} 
              aria-label="Add schedule"
              data-testid="add-schedule-button"
            >
              <FiPlus size={16} /> Add Schedule
            </AddButton>
          )}
        </ScheduleActions>
      </ScheduleHeader>

      <p>Manage nursing shifts and work schedules</p>

      <h3>Current Schedules</h3>
      <p>Overview of all nursing work schedules</p>

      {(isAdding || editingId) && (
        <ScheduleForm data-testid="schedule-form">
          <FormInput
            type="text"
            placeholder="Nurse Name"
            value={newSchedule.nurse}
            onChange={(e) => setNewSchedule({...newSchedule, nurse: e.target.value})}
            required
            aria-label="Nurse name"
            data-testid="nurse-name-input"
          />
          <FormSelect
            value={newSchedule.department}
            onChange={(e) => setNewSchedule({...newSchedule, department: e.target.value as Department})}
            aria-label="Department"
            data-testid="department-select"
          >
            {departments.map(dept => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </FormSelect>
          <FormInput
            type="date"
            value={newSchedule.date}
            onChange={(e) => setNewSchedule({...newSchedule, date: e.target.value})}
            required
            aria-label="Date"
            data-testid="date-input"
          />
          <FormSelect
            value={newSchedule.shift}
            onChange={(e) => setNewSchedule({...newSchedule, shift: e.target.value as Shift})}
            aria-label="Shift"
            data-testid="shift-select"
          >
            {shifts.map(shift => (
              <option key={shift} value={shift}>{shift}</option>
            ))}
          </FormSelect>
          <FormInput
            type="text"
            placeholder="Time (e.g., 07:00 - 19:00)"
            value={newSchedule.time}
            onChange={(e) => setNewSchedule({...newSchedule, time: e.target.value})}
            required
            aria-label="Time range"
            data-testid="time-input"
          />
          <FormButtonGroup>
            <FormButton 
              onClick={editingId ? handleUpdateSchedule : handleAddSchedule}
              primary
              type="button"
              data-testid="submit-button"
            >
              {editingId ? 'Update' : 'Add'} Schedule
            </FormButton>
            <FormButton 
              onClick={resetForm} 
              type="button"
              data-testid="cancel-button"
            >
              Cancel
            </FormButton>
          </FormButtonGroup>
        </ScheduleForm>
      )}

      {schedules.length === 0 ? (
        <EmptyState data-testid="empty-state">
          No schedules created yet. Click &quot;Add Schedule&quot; to get started.
        </EmptyState>
      ) : (
        <ScheduleTable data-testid="schedules-table">
          <thead>
            <TableRow>
              <TableHeader>Nurse</TableHeader>
              <TableHeader>Department</TableHeader>
              <TableHeader>Date</TableHeader>
              <TableHeader>Shift</TableHeader>
              <TableHeader>Time</TableHeader>
              <TableHeader>Actions</TableHeader>
            </TableRow>
          </thead>
          <tbody>
            {schedules.map((schedule) => (
              <TableRow key={schedule.id} data-testid={`schedule-row-${schedule.id}`}>
                <TableCell>{schedule.nurse}</TableCell>
                <TableCell>{schedule.department}</TableCell>
                <TableCell>{formatDateSafe(schedule.date)}</TableCell>
                <TableCell>{schedule.shift}</TableCell>
                <TableCell>{schedule.time}</TableCell>
                <TableCell>
                  <EditButton 
                    onClick={() => handleEditSchedule(schedule)}
                    aria-label={`Edit ${schedule.nurse}'s schedule`}
                    data-testid={`edit-button-${schedule.id}`}
                  >
                    <FiEdit2 size={16} />
                  </EditButton>
                  <DeleteButton 
                    onClick={() => handleDeleteSchedule(schedule.id)}
                    aria-label={`Delete ${schedule.nurse}'s schedule`}
                    data-testid={`delete-button-${schedule.id}`}
                  >
                    <FiTrash2 size={16} />
                  </DeleteButton>
                </TableCell>
              </TableRow>
            ))}
          </tbody>
        </ScheduleTable>
      )}
    </ScheduleContainer>
  );
};

export default WorkSchedule;