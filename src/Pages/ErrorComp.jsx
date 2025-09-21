import React from 'react'
import { useRouteError } from 'react-router'


const ErrorComp = () => {
    const error = useRouteError();
    console.log(error);
  return (
    <div>
        <h4>{error.statusText}</h4>
        <h4>{error.status}</h4>
        <h5>{error.data}</h5>
    </div>
  )
}

export default ErrorComp
