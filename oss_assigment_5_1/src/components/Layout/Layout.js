import React from 'react';
import Header from '../Common/Header';

const Layout = (props) => {
  return (
    <>
      <Header />
      <div className="container">
        {props.children}
      </div>
    </>
  );
};

export default Layout;