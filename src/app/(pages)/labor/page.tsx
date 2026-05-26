"use client";
import React from "react";
import * as S from "./styles";
import ImageHome from "@/components/home/cookies/imageHome/imageHome";
import LaboratoryModule from "@/components/laboratoryModule/laboratoryModule";
import ExamCardSchedulling from "@/components/exams/examSchedullingCard/examCardSchedullingCard";
import ExamResultsCard from "@/components/exams/examResultsCard/examResultsCard";
import RequestsAndFilterscard from "@/components/exams/requestsAndFiltersCard/requestsAndFiltersCard";
import { LaboratoryCard } from "@/components/laboratory/laboratoryCard/laboratoryCard";

const Labor: React.FC = () => {
  return (
    <S.Container>
      <ExamCardSchedulling />
      <ExamResultsCard />
      <RequestsAndFilterscard />

      <LaboratoryCard
        images={[
          "/assets/laboratory/laboratory2.png",
          "/assets/laboratory/laboratory_medical.png",
          "/assets/laboratory/medical_exam.png",
        ]}
      />
    </S.Container>
  );
};

export default Labor;
