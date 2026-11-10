import styled from "styled-components";

export const BaseButton = styled.button.attrs({
  type: "button",
})`
  border: none;
  border-radius: 20px;
  font-weight: bold;
  padding: 10px 20px;
`;

export const PrimaryButton = styled(BaseButton)`
  background-color: #11c7e3;
  color: #fff;

  &:hover {
    background-color: #ffffff;
    border: #11c7e3 solid thin;
    color: #11c7e3;
  }
`;

export const SecondaryButton = styled(BaseButton)`
  background-color: orange;
  color: #fff;
`;
