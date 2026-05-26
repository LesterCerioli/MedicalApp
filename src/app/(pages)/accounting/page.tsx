"use client";
import React from "react";
import * as S from "./styles";
import { Banner } from "@/components/home/cookies/homeBanner/homeBanner";
import { Section } from "lucide-react";
import BillingReport from "@/components/accountingfiscal/reports/revenue/revenue";


const Accounting: React.FC = () => {
    return (
        <S.Container>
            <section>
               <BillingReport /> 
            </section>
            

        </S.Container>

    );

};
export default Accounting;