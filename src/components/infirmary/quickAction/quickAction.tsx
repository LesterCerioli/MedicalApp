"use client";
import * as S from "./styles";


interface QuickActionProps {
    label: string;
    onClick: () => void;
}
const QuickAction: React.FC<QuickActionProps> = ({ label, onClick }) => {
    return (
        <S.ActionButton onClick={onClick}>
            {label}
        </S.ActionButton>
    );
};
export default QuickAction;

 