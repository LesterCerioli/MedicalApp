"use client";
import React from "react";
import * as S from "./styles";
import CreateDoctorRegistration from "@/components/doctors/createDoctorRegistration/createDoctorRegistration";
import { PageWrapper } from "../infirmary/styles";
import DoctorDashboard from "@/components/doctors/doctorDashboard/doctorDashboard";

const Doctor: React.FC = () => {
    return (
        <PageWrapper>
            <DoctorDashboard />
            
        </PageWrapper>
    )

}
export default Doctor;