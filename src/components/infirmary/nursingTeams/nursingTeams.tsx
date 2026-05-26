'use client';

import React, { useState } from "react";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";
import WorkSchedule from "../workSchedule/workSchedule";
import NursingStaffDirectory from "../nursingStaffDirectory/nursingStaffDirectory";

import {
  TeamsContainer,
  TeamsHeader,
  TeamsTabs,
  Tab,
  TeamCard,
  TeamHeader,
  TeamInfo,
  NurseList,
  NurseItem,
  NurseDetails,
  NurseName,
  NurseRole,
  NurseEmail,
  TeamActions,
  ActionButton,
  AddTeamForm,
  TeamFormInput,
  TeamFormButton,
  AddTeamButton,
  AddNurseForm,
  NurseFormInput,
  NurseFormButton,
  EmptyState
} from './styles';

type Department = 'ICU' | 'Emergency' | 'Pediatrics' | 'Surgery' | 'General';
type Shift = 'Day' | 'Night' | 'Evening' | 'Rotating';
type ScheduleShift = 'Day Shift' | 'Night Shift' | 'Evening Shift' | 'Rotating';

interface Nurse {
  id: string;
  name: string;
  role: string;
  email: string;
  phone?: string;
  license?: string;
  department?: string;
}

interface Team {
  id: string;
  name: string;
  department: Department;
  shift: Shift;
  nurses: Nurse[];
}

interface Schedule {
  id: string;
  nurse: string;
  department: Department;
  date: string;
  shift: ScheduleShift;
  time: string;
}

interface NursingTeamProps {
  teams: Team[];
  onTeamsChange: (updatedTeams: Team[]) => void;
}

enum TabView {
  TEAMS = 'teams',
  STAFF = 'staff',
  SCHEDULE = 'schedule'
}

const NursingTeam: React.FC<NursingTeamProps> = ({ teams, onTeamsChange }) => {
  
  const [isAddingTeam, setIsAddingTeam] = useState(false);
  const [newTeam, setNewTeam] = useState<Omit<Team, 'id' | 'nurses'>>({ 
    name: '',
    department: 'General',
    shift: 'Day'
  });
  const [selectedTeam, setSelectedTeam] = useState<string | null>(null);
  const [newNurse, setNewNurse] = useState<Omit<Nurse, 'id'>>({
    name: '',
    role: '',
    email: ''
  });
  const [activeTab, setActiveTab] = useState<TabView>(TabView.TEAMS);
    
  const [schedules, setSchedules] = useState<Schedule[]>(() => [
    {
      id: '1',
      nurse: 'Alice Johnson',
      department: 'ICU',
      date: new Date('2024-05-24').toISOString().split('T')[0],
      shift: 'Day Shift',
      time: '07:00 - 19:00'
    },
    {
      id: '2',
      nurse: 'Bob Smith',
      department: 'ICU',
      date: new Date('2024-05-24').toISOString().split('T')[0],
      shift: 'Day Shift',
      time: '07:00 - 19:00'
    },
    {
      id: '3',
      nurse: 'David Wilson',
      department: 'Emergency',
      date: new Date('2024-05-24').toISOString().split('T')[0],
      shift: 'Night Shift',
      time: '19:00 - 07:00'
    }
  ]);
  
  const departments: Department[] = ['ICU', 'Emergency', 'Pediatrics', 'Surgery', 'General'];
  const shifts: Shift[] = ['Day', 'Night', 'Evening', 'Rotating'];
  
  const handleAddTeam = () => {
    if (!newTeam.name?.trim()) return;
    if (!newTeam.department) return;
    if (!newTeam.shift) return;

    const teamToAdd: Team = {
      id: Date.now().toString(),
      ...newTeam,
      nurses: []
    };
    onTeamsChange([...teams, teamToAdd]);
    setNewTeam({ name: '', department: 'General', shift: 'Day' });
    setIsAddingTeam(false);
  };

  const handleDeleteTeam = (teamId: string) => {
    if (window.confirm('Confirm deletion?')) {
      onTeamsChange(teams.filter(team => team.id !== teamId));
    }
  };

  const handleAddNurse = (teamId: string) => {
    if (!newNurse.name?.trim()) return;
    if (!newNurse.role?.trim()) return;
    if (!newNurse.email?.trim()) return;

    const updatedTeams = teams.map(team => {
      if (team.id === teamId) {
        return {
          ...team,
          nurses: [
            ...team.nurses,
            {
              id: Date.now().toString(),
              ...newNurse
            }
          ]
        };
      }
      return team;
    });
    onTeamsChange(updatedTeams);
    setNewNurse({ name: '', role: '', email: '' });
    setSelectedTeam(null);
  };

  const handleTeamFieldChange = (field: keyof Omit<Team, 'id' | 'nurses'>, value: string) => {
    setNewTeam(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  return (
    <TeamsContainer>
      <TeamsTabs>
        {Object.values(TabView).map((tab) => (
          <Tab
            key={tab}
            active={activeTab === tab}
            onClick={() => setActiveTab(tab)}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </Tab>
        ))}
      </TeamsTabs>

      {activeTab === TabView.TEAMS && (
        <>
          {teams.length === 0 ? (
            <EmptyState>{`No teams created yet. Click "Create New Team" to get started.`}</EmptyState>
          ) : (
            teams.map((team) => (
              <TeamCard key={team.id}>
                <TeamHeader>
                  <TeamInfo>
                    <h3>{team.name}</h3>
                    <p>{`${team.department} • ${team.shift} Shift`}</p>
                  </TeamInfo>
                  <TeamActions>
                    <ActionButton onClick={() => setSelectedTeam(selectedTeam === team.id ? null : team.id)}>
                      <FiPlus size={16} /> Add Nurse
                    </ActionButton>
                    <ActionButton>
                      <FiEdit2 size={16} /> Edit
                    </ActionButton>
                    <ActionButton onClick={() => handleDeleteTeam(team.id)}>
                      <FiTrash2 size={16} /> Delete
                    </ActionButton>
                  </TeamActions>
                </TeamHeader>

                <NurseList>
                  {team.nurses.length > 0 ? (
                    team.nurses.map((nurse) => (
                      <NurseItem key={nurse.id}>
                        <NurseDetails>
                          <NurseName>{nurse.name}</NurseName>
                          <NurseRole>{nurse.role}</NurseRole>
                        </NurseDetails>
                        <NurseEmail>{nurse.email}</NurseEmail>
                      </NurseItem>
                    ))
                  ) : (
                    <EmptyState>No nurses assigned to this team</EmptyState>
                  )}
                </NurseList>

                {selectedTeam === team.id && (
                  <AddNurseForm>
                    <NurseFormInput
                      type="text"
                      placeholder="Nurse Name"
                      value={newNurse.name}
                      onChange={(e) => setNewNurse({...newNurse, name: e.target.value})}
                      required
                    />
                    <NurseFormInput
                      type="text"
                      placeholder="Role"
                      value={newNurse.role}
                      onChange={(e) => setNewNurse({...newNurse, role: e.target.value})}
                      required
                    />
                    <NurseFormInput
                      type="email"
                      placeholder="Email"
                      value={newNurse.email}
                      onChange={(e) => setNewNurse({...newNurse, email: e.target.value})}
                      required
                    />
                    <NurseFormButton onClick={() => handleAddNurse(team.id)}>
                      Add Nurse
                    </NurseFormButton>
                  </AddNurseForm>
                )}
              </TeamCard>
            ))
          )}

          {isAddingTeam ? (
            <AddTeamForm>
              <h3>Create New Team</h3>
              <TeamFormInput
                type="text"
                placeholder="Team Name"
                value={newTeam.name}
                onChange={(e) => handleTeamFieldChange('name', e.target.value)}
                required
              />
              <select
                value={newTeam.department}
                onChange={(e) => handleTeamFieldChange('department', e.target.value)}
                required
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
              <select
                value={newTeam.shift}
                onChange={(e) => handleTeamFieldChange('shift', e.target.value)}
                required
              >
                {shifts.map(shift => (
                  <option key={shift} value={shift}>{shift} Shift</option>
                ))}
              </select>
              <TeamFormButton onClick={handleAddTeam}>Create Team</TeamFormButton>
              <TeamFormButton onClick={() => setIsAddingTeam(false)}>Cancel</TeamFormButton>
            </AddTeamForm>
          ) : (
            <AddTeamButton onClick={() => setIsAddingTeam(true)}>
              <FiPlus size={16} /> Create New Team
            </AddTeamButton>
          )}
        </>
      )}

      {activeTab === TabView.STAFF && <NursingStaffDirectory />}

      {activeTab === TabView.SCHEDULE && (
        <WorkSchedule 
          schedules={schedules} 
          onSchedulesChange={setSchedules}
        />
      )}
    </TeamsContainer>
  );
};

export default NursingTeam;