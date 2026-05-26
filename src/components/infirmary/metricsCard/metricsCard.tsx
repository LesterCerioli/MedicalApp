"use client";
import { CardContainer, Change, Title, Value } from "./styles";

interface MetricsCardProps {
  title: string;
  value: number;
  changePercent: number;
}

export default function MetricsCard({
  title,
  value,
  changePercent
}: MetricsCardProps) {
  // Hardcoded English labels
  const changeLabel = changePercent >= 0 ? "Up" : "Down";
  const referencePeriod = "vs last period";

  const changeValue = `${Math.abs(changePercent)}%`;

  return (
    <CardContainer>
      <Title>{title}</Title>
      <Value>{value}</Value>
      <Change $positive={changePercent >= 0}>
        {changeLabel} {changeValue} {referencePeriod}
      </Change>
    </CardContainer>
  );
}