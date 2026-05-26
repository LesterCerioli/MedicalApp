"use client";

import * as S from "./styles";
import Image from "next/image";
import medicalAppTransferImage from "@/assets/imagesHome/mwical_transfers.svg";

const MedicalTransferCard: React.FC = () => {
    return (
        <S.CardContainer>
            <Image src={medicalAppTransferImage} alt="Medical Transfers" width={120} height={120} />
            <S.CardText>
                Safe and reliable patient transportation between clinics, hospitals, or home—always with professional care.

            </S.CardText>

        </S.CardContainer>

    );

};
export default MedicalTransferCard;
