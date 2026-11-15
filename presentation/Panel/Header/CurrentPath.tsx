"use client";
import { usePathname } from 'next/navigation';
import React from 'react'

const CurrentPath = () => {
    const url = usePathname();
    console.log(url);
  return (
    <div>{url}</div>
  )
}

export default CurrentPath