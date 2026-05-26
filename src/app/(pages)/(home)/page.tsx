"use client";
import React from "react";
import * as S from "./styles";
import Cookies from "@/components/home/cookies/cookies/cookies";
import ImageHome from "@/components/home/cookies/imageHome/imageHome";
import SubscriptionCard from "@/components/home/subscriptionCard/subscriptionCard";
import OnlineAppointmentCard from "@/components/home/onlineAppointmentCard/onlineAppointmentCard";
import MedicalTransferCard from "@/components/home/medicalTransferCard/medicalTransferCard";

const Home: React.FC = () => {
  return (
    <S.Container>
      

      <S.ImageSection>
        <SubscriptionCard />
        <ImageHome />
        <OnlineAppointmentCard />
        <MedicalTransferCard />
      </S.ImageSection>

      <S.Cokkies>
        <Cookies />
      </S.Cokkies>
    </S.Container>
  );
};

export default Home;
