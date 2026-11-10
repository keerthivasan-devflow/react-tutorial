import { BUY_MOBILE } from "../actions/buyMobile";

export let mobile = {
  numberOfMobiles: 1000,
};

export const buyMobileReducer = (state = mobile, action) => {
  switch (action.type) {
    case BUY_MOBILE:
      return {
        ...state,
        numberOfMobiles: state.numberOfMobiles - action.payload,
      };
    default:
      return state;
  }
};
