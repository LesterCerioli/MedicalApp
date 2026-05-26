"use client";
import React, { useState } from 'react';
import * as S from './styles';
import {
  FiHome,
  FiCalendar,
  FiFileText,
  FiActivity,
  FiArchive,
  FiChevronLeft
} from 'react-icons/fi';

import MetricsCard from '@/components/infirmary/metricsCard/metricsCard';
import QuickAction from '@/components/infirmary/quickAction/quickAction';
import ActivityItem from '@/components/infirmary/activityItem/activityItem';
import MedicalRecordFilter from '../medicalRecordFilter/medicalRecordFilter';

type MetricTitle = "patientCount" | "medicationRate" | "infectionRate";
type ActivityTitle = "administerMedication" | "monitorVitals" | "changeBandages" | "assistMobility" | "recordObservations" | "hygieneCare" | "preparePatient";
type TimeOfDay = "morning" | "afternoon" | "evening" | "night";

interface Metric {
  title: MetricTitle;
  value: number;
  changePercent: number;
}

interface Activity {
  id: number;
  title: ActivityTitle;
  description: string;
  time: TimeOfDay;
  completed: boolean;
}

interface QuickAction {
  label: string;
  action: () => void;
}

interface DashboardData {
  metrics: Metric[];
  activities: Activity[];
  quickActions: QuickAction[];
}

const DoctorDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: 'Dashboard', icon: <FiHome size={24} /> },
    { id: 'Appointments', icon: <FiCalendar size={24} /> },
    { id: 'Medical Exams', icon: <FiFileText size={24} /> },
    { id: 'Patient Monitoring', icon: <FiActivity size={24} /> },
    { id: 'Medical Records', icon: <FiArchive size={24} /> }
  ];

  const dashboardData: DashboardData = {
    metrics: [
      { title: "patientCount", value: 24, changePercent: 12 },
      { title: "medicationRate", value: 8, changePercent: 5 },
      { title: "infectionRate", value: 156, changePercent: 8 },
      { title: "patientCount", value: 12, changePercent: -3 }
    ],
    activities: [
      {
        id: 1,
        title: "administerMedication",
        description: 'New appointment with Dr. Smith',
        time: "morning",
        completed: false
      },
      {
        id: 2,
        title: "monitorVitals",
        description: 'Blood test results available',
        time: "afternoon",
        completed: true
      }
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
          {!isCollapsed && <p>Doctor</p>}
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
          {!isCollapsed && <p>Logged in as: Doctor</p>}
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
                  title={metric.title}
                  value={metric.value}
                  changePercent={metric.changePercent}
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

            
          </>
        ) : (
          <S.TabContent>
            <h1>{activeTab}</h1>
            {activeTab === 'Medical Records' ? (
              <MedicalRecordFilter />
            ) : (
              <p>Content for {activeTab} will appear here</p>
            )}
          </S.TabContent>
        )}
      </S.MainContent>
    </S.DashboardLayout>
  );
};

export default DoctorDashboard;