"use client";
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  FiActivity, FiArchive, FiCalendar, FiChevronLeft, 
  FiFileText, FiHome, FiMonitor, FiUsers, FiCreditCard,
  FiMenu, FiX, 
  FiChevronRight
} from "react-icons/fi";
import * as S from './styles';
import MetricsCard from '@/components/infirmary/metricsCard/metricsCard';
import { Team } from '@/types/nursing';
import QuickAction from '@/components/infirmary/quickAction/quickAction';
import ActivityItem, { ActivityType, TimeOfDay } from '@/components/infirmary/activityItem/activityItem';
import CreateAppointmentsForm from '@/components/appointments/createAppointmentsForm/createAppointmentForm';
import AppointmentFilter from '@/components/appointments/appointmentFilter/appointmentFilter';




interface Activity {
  id: number;
  activityType: ActivityType;
  description: string;
  time: TimeOfDay;
  completed: boolean;
}

const PatientDashboard: React.FC = () => {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState('Dashboard');
    const [isCollapsed, setIsCollapsed] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [teams, setTeams] = useState<Team[]>([]);
    const [metrics, setMetrics] = useState<{title: string, value: number, change: number}[]>([]);
    const [activities, setActivities] = useState<Activity[]>([
        {
            id: 1,
            activityType: 'nedicalappointmentschedulling',
            description: 'Medical Appointment Scheduling #123',
            time: 'morning',
            completed: true
        }
        
    ]);

    
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768);
            
            if (window.innerWidth <= 768) {
                setIsCollapsed(true);
            }
        };
        
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const handleTeamsChange = (updatedTeams: Team[]) => {
        setTeams(updatedTeams);
    };

    const handleToggleActivity = (id: number) => {
        setActivities(prevActivities => 
            prevActivities.map(activity => 
                activity.id === id 
                    ? { ...activity, completed: !activity.completed } 
                    : activity
            )
        );
    };

    const menuItems = [
        { id: 'Dashboard', icon: <FiHome size={22} /> },
        { id: 'Medical Appointment Scheduling', icon: <FiMonitor size={22} /> },
        { id: 'Exams', icon: <FiFileText size={22} /> },
        
    ];

    const quickActions = [
        { 
            label: 'Medical Appointment Scheduling',
            action: () => setActiveTab('Medical Appointment Scheduling') 
        },
        
        { 
            label: 'Exam', 
            action: () => setActiveTab('Exame') 

        }
        
        
    ];

    const handleMenuClick = (id: string) => {
        if (id === 'Exams') {
            router.push('http://localhost:3000/labor');
            return;
        }
        setActiveTab(id);
        
        if (isMobile) {
            setIsCollapsed(true);
        }
    };

    const renderContent = () => {
        switch(activeTab) {
            case 'Dashboard':
                return (
                    <>
                        <h1>Dashboard</h1>
                        
                        <S.MetricsGrid>
                            {metrics.map((metric, index) => (
                                <MetricsCard
                                    key={index}
                                    title={metric.title}
                                    value={metric.value}
                                    changePercent={metric.change}
                                />
                            ))}
                        </S.MetricsGrid>

                        <S.ActionsSection>
                            <h2>Quick Actions</h2>
                            <S.ActionsGrid>
                                {quickActions.map((action, index) => (
                                    <QuickAction
                                        key={index}
                                        label={action.label}
                                        onClick={action.action}
                                    />
                                ))}
                            </S.ActionsGrid>
                        </S.ActionsSection>

                        <S.ActivitiesSection>
                            <h2>Recent Activities</h2>
                            {activities.map((activity) => (
                                <ActivityItem
                                    key={activity.id}
                                    description={activity.activityType}
                                    time={activity.time}
                                    completed={activity.completed}
                                    onToggle={() => handleToggleActivity(activity.id)}
                                />
                            ))}
                        </S.ActivitiesSection>
                    </>
                );
            
            case 'Medical Appointment Scheduling':
                return (
                    <>
                        <h1>Medical Appointment Scheduling</h1>
                        <CreateAppointmentsForm />
                        <AppointmentFilter />
                    </>
                    
                );
            
            default:
                return (
                    <S.TabContent>
                        <h1>{activeTab}</h1>
                        <p>Content for {activeTab} will appear here</p>
                    </S.TabContent>
                );
        }
    };

    return (
        <S.DashboardLayout>
            
            <S.MobileOverlay 
                $visible={isMobile && !isCollapsed} 
                onClick={() => setIsCollapsed(true)}
            />

            <S.Sidebar $collapsed={isCollapsed}>
                <S.LogoContainer $collapsed={isCollapsed}>
                    <h2>Medical App</h2>
                    
                    {!isCollapsed && <p>Patient</p>}
                </S.LogoContainer>
                
                <S.NavMenu>
                    {menuItems.map((item) => (
                        <S.NavItem 
                            key={item.id}
                            onClick={() => handleMenuClick(item.id)}
                            $collapsed={isCollapsed}
                            $active={activeTab === item.id}
                            data-label={item.id} /* Para tooltip no modo colapsado */
                            title={isCollapsed ? item.id : undefined} /* Fallback tooltip nativo */
                        >
                            {item.icon}
                            {!isCollapsed && <span>{item.id}</span>}
                        </S.NavItem>
                    ))}
                </S.NavMenu>
                
                <S.UserInfo $collapsed={isCollapsed}>
                    {!isCollapsed && <p>Logged in as: Administrator</p>}
                    <S.ToggleButton 
                        onClick={() => setIsCollapsed(!isCollapsed)}
                        $collapsed={isCollapsed}
                    >
                        {isCollapsed ? (
                            isMobile ? <FiMenu size={18} /> : <FiChevronRight size={18} />
                        ) : (
                            isMobile ? <FiX size={18} /> : <><FiChevronLeft size={16} /> <span>Collapse</span></>
                        )}
                        
                    </S.ToggleButton>
                </S.UserInfo>
            </S.Sidebar>

            <S.MainContent $collapsed={isCollapsed}>
                {renderContent()}
            </S.MainContent>
        </S.DashboardLayout>
    );
};

export default PatientDashboard;