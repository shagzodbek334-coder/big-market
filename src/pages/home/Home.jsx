import React from 'react';
import Heroslider from '../../components/heroslider/Heroslider';
import Box from '../../components/Box';
import "../../index.css";
import { Link } from 'react-router-dom';

function Home({ data }) {
  return (
    <>
      <Heroslider />

      <div className="container">
        <div className="ff">
          {data && data.map((info) => (
            <Link to={`/p/${info.id}`} key={info.id}>
              <Box item={info} />
            </Link>
          ))} {data && data.map((info) => (
            <Link to={`/p/${info.id}`} key={info.id}>
              <Box item={info} />
            </Link>
          ))} {data && data.map((info) => (
            <Link to={`/p/${info.id}`} key={info.id}>
              <Box item={info} />
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

export default Home;