export const BUY_MOBILE = "BUY_MOBILE";

export const buyMobile = (qty) => {
  return {
    type: BUY_MOBILE,
    payload: qty,
  };
};
