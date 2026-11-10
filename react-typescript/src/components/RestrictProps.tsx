type RandomNumberProps = {
  value: number;
  isPositive: boolean;
  isNegative: boolean;
  isZero: boolean;
};

type ValueProps = {
  value: number;
};

type PositiveProps = ValueProps & {
  isPositive: boolean;
  isNegative?: never;
  isZero?: never;
};

type NegativeProps = ValueProps & {
  isPositive?: never;
  isNegative: boolean;
  isZero?: never;
};

type ZeroProps = ValueProps & {
  isPositive?: never;
  isNegative?: never;
  isZero: boolean;
};

type Props = PositiveProps | NegativeProps | ZeroProps;

const RestrictProps = ({ value, isPositive, isNegative, isZero }: Props) => {
  return (
    <div>
      {value} {isPositive && "Positive"} {isNegative && "Negative"}{" "}
      {isZero && "Zero"}
    </div>
  );
};

export default RestrictProps;
