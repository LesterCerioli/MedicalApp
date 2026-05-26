import { useState } from "react";
import * as S from "./styles";

const RequestsAndFiltersCard: React.FC = () => {
  const [isShaking, setIsShaking] = useState(false);

  const handleClick = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500); // Duração da animação
  };

  return (
    <S.Card isShaking={isShaking} onClick={handleClick}>
      Requests And Filters
    </S.Card>
  );
};

export default RequestsAndFiltersCard;
