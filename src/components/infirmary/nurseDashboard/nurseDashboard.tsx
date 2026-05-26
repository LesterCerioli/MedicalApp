"use client";
import React, { useState } from 'react';
import * as S from './styles';
import { 
  FiHome, 
  FiMonitor, 
  FiCalendar, 
  FiFileText, 
  FiUsers, 
  FiActivity, 
  FiArchive,
  FiChevronLeft
} from 'react-icons/fi';
import MetricsCard from '../metricsCard/metricsCard';
import QuickAction from '../quickAction/quickAction';
import ActivityItem from '../activityItem/activityItem';
import NursingTeam from '../nursingTeams/nursingTeams';
import { Department, Shift, Nurse, Team } from '@/./types/nursing';
import { id } from 'date-fns/locale/id';

const NurseDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [teams, setTeams] = useState<Team[]>([
    {
      id: '1',
      name: 'Emergency Team',
      department: 'Emergency',
      shift: 'Day',
      nurses: [
        { id: '1', name: 'Nurse John', role: 'Head Nurse', email: 'john@example.com' },
        { id: '2', name: 'Nurse Mary', role: 'RN', email: 'mary@example.com' }
      ]
    },
    {
      id: '2',
      name: 'Surgery Team',
      department: 'Surgery',
      shift: 'Night',
      nurses: [
        { id: '3', name: 'Nurse David', role: 'Anesthetist', email: 'david@example.com' }
      ]
    }
  ]);

  const handleTeamsChange = (updatedTeams: Team[]) => {
    setTeams(updatedTeams);
  };

  const menuItems = [
    { id: 'Dashboard', icon: <FiHome size={24} /> },
    { id: 'Room Monitor', icon: <FiMonitor size={24} /> },
    { id: 'Appointments', icon: <FiCalendar size={24} /> },
    { id: 'Medical Exams', icon: <FiFileText size={24} /> },
    { id: 'Nursing Teams', icon: <FiUsers size={24} /> },
    { id: 'Patient Monitoring', icon: <FiActivity size={24} /> },
    { id: 'Medical Records', icon: <FiArchive size={24} /> }
  ];

  const dashboardData = {
    metrics: [
      { title: 'Patients Today', value: 24, change: 12 },
      { title: 'Scheduled Exams', value: 8, change: 5 },
      { title: 'Active Patients', value: 156, change: 8 },
      { title: 'Pending Results', value: 12, change: -3 }
    ],
    activities: [
      { id: 1, description: 'New appointment with Dr. Smith', time: '10 mins ago', completed: false },
      { id: 2, description: 'Blood test results available', time: '25 mins ago', completed: true }
    ],
    quickActions: [
      { label: 'Schedule Appointment', action: () => console.log('Schedule') },
      { label: 'Manage Patients', action: () => console.log('Manage') },
      { label: 'Add Exam', action: () => console.log('Add Exam') },
      { label: 'View Reports', action: () => console.log('View Reports') }
    ]
  };

  return (
    <S.DashboardLayout>
      <S.Sidebar $collapsed={isCollapsed}>
        <S.LogoContainer $collapsed={isCollapsed}>
          <br />
          <h2>Medical App</h2>
          {!isCollapsed && <p>Infirmary</p>}
        </S.LogoContainer>
        
        <S.NavMenu>
          {menuItems.map((item) => (
            <S.NavItem 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              $collapsed={isCollapsed}
            >
              {item.icon}
              {!isCollapsed && item.id}
            </S.NavItem>
          ))}
        </S.NavMenu>
        
        <S.UserInfo $collapsed={isCollapsed}>
          {!isCollapsed && <p>Logged in as: Nurse</p>}
          <S.ToggleButton onClick={() => setIsCollapsed(!isCollapsed)}>
            {isCollapsed ? '>>' : <><FiChevronLeft size={18} /> Collapse</>}
          </S.ToggleButton>
        </S.UserInfo>
      </S.Sidebar>

      <S.MainContent $collapsed={isCollapsed}>
        {activeTab === 'Dashboard' ? (
          <>
            <h1>Dashboard</h1>
            
            <S.MetricsGrid>
              {dashboardData.metrics.map((metric, index) => (
                <MetricsCard
                  key={index}
                  title="patientCount" // ou qualquer chave real: "medicationRate", "infectionRate"…
                  value={metric.value}
                  changePercent={metric.change}
                />
              ))}
            </S.MetricsGrid>

            <S.ActionsSection>
              <h2>Quick Actions</h2>
              <S.ActionsGrid>
                {dashboardData.quickActions.map((action, index) => (
                  <QuickAction
                    key={index}
                    label={action.label}
                    onClick={action.action}
                  />
                ))}
              </S.ActionsGrid>
            </S.ActionsSection>

            <S.ActivitiesSection>
              <h2>Recent Activity</h2>
              {dashboardData.activities.map((activity) => (
                <ActivityItem
                  key={activity.id}
                  description="hygieneCare"       
                  time="morning"                  
                  completed={true}
                />
              ))}
            </S.ActivitiesSection>
          </>
        ) : (
          <S.TabContent>
            <h1>{activeTab}</h1>
            {activeTab === 'Nursing Teams' ? (
              <NursingTeam teams={teams} onTeamsChange={handleTeamsChange} />
            ) : (
              <p>Content for {activeTab} will appear here</p>
            )}
          </S.TabContent>
        )}
      </S.MainContent>
    </S.DashboardLayout>
  );
};

export default NurseDashboard;