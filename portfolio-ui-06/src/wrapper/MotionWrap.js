import React from 'react';

// Individual elements own their entrance motion; the section stays visible as a fallback.
const MotionWrap = (Component, classNames) => function HOC() {
  return <div className={`${classNames} app__flex`}><Component /></div>;
};

export default MotionWrap;
