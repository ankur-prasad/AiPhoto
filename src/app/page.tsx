'use client';

import React, { useState } from 'react';
import TerminalWelcome from '@/components/TerminalWelcome';
import { useRouter } from 'next/navigation';

export default function WelcomePage() {
  const router = useRouter();

  const handleEnterSite = () => {
    router.push('/home');
  };

  return (
    <TerminalWelcome onEnterSite={handleEnterSite} />
  );
}