"use client";
import React, { useState } from 'react'
import SeekerFoundDashboard from './SeekerFoundDashboard';
import SeekerForm from './SeekerForm';

export default function SeekerDashboard() {
  const [userIdFoundInUserProfiles, setUserIdFoundInUserProfiles] = useState(false);

  return (
    <div>
      {userIdFoundInUserProfiles ? <SeekerFoundDashboard/>:<SeekerForm/>}
    </div>
  )
}
