
import React, { useState } from "react";
import * as S from "./styles";

const ExamCardSchedulling: React.FC = () => {
  const [isShaking, setIsShaking] = useState(false);

  const handleClick = () => {
    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 500); // Duração da animação
  };

  return (
    <S.Card isShaking={isShaking} onClick={handleClick}>
      Exam Schedulling
    </S.Card>
  );
};

export default ExamCardSchedulling;
