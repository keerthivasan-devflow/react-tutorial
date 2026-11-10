import React from "react";
import { connect, useDispatch, useSelector } from "react-redux";
import { buyMobile } from "../actions/buyMobile";

const MobileView = ({ totalMobilesCount, mobileDispatch, props }) => {
  const { brand, model } = props;
  // const mobileState = useSelector((state) => state.mobile.numberOfMobiles);
  // const dispatch = useDispatch();
  return (
    <div>
      <h1>
        Mobile ({brand}) ({model}) - {totalMobilesCount}
      </h1>
      <button
        type="button"
        className="border border-gray-500 px-4"
        onClick={() => mobileDispatch(20)}
      >
        Buy Mobile
      </button>
    </div>
  );
};

const mapStateToProps = (state, ownProps) => {
  return {
    totalMobilesCount: state.mobile.numberOfMobiles,
    props: ownProps,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    mobileDispatch: (number) => dispatch(buyMobile(number)),
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(MobileView);
