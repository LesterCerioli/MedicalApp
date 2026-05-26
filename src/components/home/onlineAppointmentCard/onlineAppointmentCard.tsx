"use client";

import * as S from "./styles";
import Image from "next/image";
import medicalAppImage from "@/assets/imagesHome/medicalapp_online_appointment.svg";
const OnlineAppointmentCard: React.FC = () => {
    return (
        <S.CardContainer>
            <Image src={medicalAppImage} alt="Online Schedulling" width={120} height={120} />
            <S.CardText>
                Schedule your medical appointment quickly and securely through our app.
            </S.CardText>

        </S.CardContainer>
    );
};
export default OnlineAppointmentCard;