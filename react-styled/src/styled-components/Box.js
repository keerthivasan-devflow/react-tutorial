import styled from "styled-components";

export const Box = styled.div`
  background-color: ${({ $variant }) =>
    $variant === "outline" ? "transparent" : "#fff700"};

  border: ${({ $variant }) => {
    return $variant === "outline" ? "solid 10px #fff700" : "none";
  }};

  width: 500px;
  height: 500px;
  padding: 10px 20px;
`;

export const OutlinedBox = styled(Box)`
  background-color: transparent;
  border: solid 10px #fff700;
`;
