'use client'

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Typewriter } from './ui/Typewriter';

interface TerminalWelcomeProps {
  onEnterSite?: () => void;
}

const TerminalWelcome: React.FC<TerminalWelcomeProps> = ({ onEnterSite }) => {
  const [userInput, setUserInput] = useState('');
  const [deviceType, setDeviceType] = useState('');
  const [cookieConsent, setCookieConsent] = useState('');
  const [cursorPosition, setCursorPosition] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(true);
  
  // Terminal flow states
  const [showHeader, setShowHeader] = useState(true);
  const [headerComplete, setHeaderComplete] = useState(false);
  const [showDeviceButtons, setShowDeviceButtons] = useState(false);
  const [deviceSelected, setDeviceSelected] = useState(false);
  const [showSystemInit, setShowSystemInit] = useState(false);
  const [showLoadingItems, setShowLoadingItems] = useState(false);
  const [showPortfolioHeader, setShowPortfolioHeader] = useState(false);
  const [showWelcomeText, setShowWelcomeText] = useState(false);
  const [showPrivacySequence, setShowPrivacySequence] = useState(false);
  const [showPrivacyInput, setShowPrivacyInput] = useState(false);
  const [privacyInputComplete, setPrivacyInputComplete] = useState(false);
  const [showFinalSequence, setShowFinalSequence] = useState(false);
  const [showFinalInput, setShowFinalInput] = useState(false);
  
  const router = useRouter();

  // Cursor blinking effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible(prev => !prev);
    }, 530); // Standard terminal cursor blink rate

    return () => clearInterval(interval);
  }, []);

  // Keep cursor position in sync with input length
  useEffect(() => {
    if (cursorPosition > userInput.length) {
      setCursorPosition(userInput.length);
    }
  }, [userInput, cursorPosition]);

  // Reset cursor position when input fields appear
  useEffect(() => {
    if (showPrivacyInput || showFinalInput) {
      setCursorPosition(0);
      setUserInput('');
    }
  }, [showPrivacyInput, showFinalInput]);

  // Terminal sequences
  const headerSequence = [
    '─[ankur@website-sys]─[~]',
    '',
    'ANKUR PRASAD | PORTFOLIO ACCESS',
  ].join('\n');

  const separatorSequence = '\n==============================';
  
  const devicePromptSequence = [
    '',
    'Select your device for optimal experience:',
    ''
  ].join('\n');

  const systemInitSequence = [
    '',
    'SYSTEM INITIALIZING...',
    '════════════════════════'
  ].join('\n');

  const loadingItemsSequence = [
    '',
    'Loading portfolio components...',
    'Initializing 3D globe renderer...',
    'Preparing immersive experience...'
  ].join('\n');

  const portfolioHeaderSequence = [
    '',
    '=================================',
    'ANKUR PRASAD | DIGITAL PORTFOLIO',
    '================================='
  ].join('\n');

  const welcomeTextSequence = [
    '',
    'Welcome to an interactive showcase of',
    'photography, technology, and innovation.',
    '',
    'Experience includes:',
    '• Interactive 3D globe navigation',
    '• AI-powered experiments',
    '• Immersive visual storytelling'
  ].join('\n');

  const privacySequence = [
    '',
    '=================================',
    'PRIVACY & COOKIES CONFIGURATION',
    '==============================',
    '',
    '[1] Accept All - Enable analytics & personalization',
    '[2] Essential Only - Basic functionality only',
    '',
    'Enter selection: '
  ].join('\n');

  const getFinalSequence = () => [
    '',
    '=================================',
    'SYSTEM READY',
    '============',
    '',
    'Configuration Summary:',
    `> Device: ${deviceType === 'desktop' ? 'Desktop/Computer' : 'Mobile/Tablet'}`,
    `> Privacy: ${cookieConsent === '1' ? 'Full Experience' : 'Essential Only'}`,
    '',
    'Launch portfolio interface?',
    '',
    '[Y] Yes, launch now',
    '[N] No, remain in terminal',
    '',
    'Enter selection: '
  ].join('\n');

  // Auto-progress through initial states
  useEffect(() => {
    if (headerComplete && !showDeviceButtons) {
      setShowDeviceButtons(true);
    }
  }, [headerComplete, showDeviceButtons]);

  const handleDeviceSelection = (device: 'desktop' | 'mobile') => {
    if (device === 'mobile') {
      alert('Mobile experience coming soon! Please use desktop for now.');
      return;
    }
    
    setDeviceType(device);
    setDeviceSelected(true);
    setShowDeviceButtons(false);
    
    // Start instant line-by-line sequence
    setTimeout(() => setShowSystemInit(true), 500);
    setTimeout(() => setShowLoadingItems(true), 1000);
    setTimeout(() => setShowPortfolioHeader(true), 1800);
    setTimeout(() => setShowWelcomeText(true), 2300);
    setTimeout(() => setShowPrivacySequence(true), 3500);
    setTimeout(() => setShowPrivacyInput(true), 4000);
  };

  const handlePrivacySelection = () => {
    if (userInput === '1' || userInput === '2') {
      setCookieConsent(userInput);
      
      // Store preferences
      if (typeof window !== 'undefined') {
        localStorage.setItem('cookieConsent', userInput);
        localStorage.setItem('deviceType', deviceType);
        if (userInput === '1') {
          localStorage.setItem('analyticsEnabled', 'true');
        }
      }
      
      setUserInput('');
      setCursorPosition(0);
      setShowPrivacyInput(false);
      setPrivacyInputComplete(true);
      setTimeout(() => setShowFinalSequence(true), 300);
      setTimeout(() => setShowFinalInput(true), 800);
    } else {
      alert('Please enter 1 or 2');
      setUserInput('');
      setCursorPosition(0);
    }
  };

  const handleFinalSelection = () => {
    if (userInput.toLowerCase() === 'y' || userInput.toLowerCase() === 'yes') {
      router.push('/home');
    } else if (userInput.toLowerCase() === 'n' || userInput.toLowerCase() === 'no') {
      setUserInput('');
      setCursorPosition(0);
      alert('Terminal mode - More features coming soon!');
    } else {
      alert('Please enter Y or N');
      setUserInput('');
      setCursorPosition(0);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (showPrivacyInput) {
        handlePrivacySelection();
      } else if (showFinalInput) {
        handleFinalSelection();
      }
    }
  };

  return (
    <div className="min-h-screen bg-black text-green-400 font-mono text-sm p-8 overflow-y-auto flex flex-col justify-end">
      <div className="max-w-4xl space-y-4 flex-shrink-0">
        
        {/* Header Sequence */}
        {showHeader && (
          <Typewriter
            text={headerSequence}
            speed={30}
            className="font-mono text-green-400 whitespace-pre-line"
            onComplete={() => setHeaderComplete(true)}
            showCursor={false}
          />
        )}

        {/* Separator - Fast */}
        {headerComplete && (
          <Typewriter
            text={separatorSequence}
            speed={20}
            className="font-mono text-green-400 whitespace-pre-line"
            onComplete={() => {
              setTimeout(() => setShowDeviceButtons(true), 100);
            }}
            showCursor={false}
          />
        )}

        {/* Device Prompt */}
        {headerComplete && (
          <Typewriter
            text={devicePromptSequence}
            speed={20}
            className="font-mono text-green-400 whitespace-pre-line"
            showCursor={false}
          />
        )}

        {/* Device Selection Buttons */}
        {showDeviceButtons && !deviceSelected && (
          <div className="flex flex-col space-y-4 max-w-md">
            <button
              onClick={() => handleDeviceSelection('desktop')}
              className="bg-transparent border border-green-400 text-green-400 font-mono px-6 py-3 hover:bg-green-400 hover:text-black transition-colors duration-200 text-left"
            >
              → [1] DESKTOP/COMPUTER (Recommended)
              <div className="text-sm opacity-70 mt-1">Full interactive experience</div>
            </button>
            
            <button
              onClick={() => handleDeviceSelection('mobile')}
              className="bg-transparent border border-green-400 text-green-400 font-mono px-6 py-3 hover:bg-green-400 hover:text-black transition-colors duration-200 text-left"
            >
              → [2] MOBILE/TABLET (Coming Soon)
              <div className="text-sm opacity-70 mt-1">Optimized mobile experience in development</div>
            </button>
          </div>
        )}

        {/* Show selected device confirmation */}
        {deviceSelected && (
          <div className="font-mono text-green-400">
            <div>{'>'} {deviceType === 'desktop' ? '1' : '2'}</div>
            <div>Device selected: {deviceType === 'desktop' ? 'Desktop/Computer' : 'Mobile/Tablet'}</div>
          </div>
        )}

        {/* System Initialization - Instant display */}
        {showSystemInit && (
          <div className="font-mono text-green-400 whitespace-pre-line">
            {systemInitSequence}
          </div>
        )}

        {/* Loading Items - Instant display */}
        {showLoadingItems && (
          <div className="font-mono text-green-400 whitespace-pre-line">
            {loadingItemsSequence}
          </div>
        )}

        {/* Portfolio Header - Instant display */}
        {showPortfolioHeader && (
          <div className="font-mono text-green-400 whitespace-pre-line">
            {portfolioHeaderSequence}
          </div>
        )}

        {/* Welcome Text - Instant display */}
        {showWelcomeText && (
          <div className="font-mono text-green-400 whitespace-pre-line">
            {welcomeTextSequence}
          </div>
        )}

        {/* Privacy Configuration - Instant display */}
        {showPrivacySequence && (
          <div className="font-mono text-green-400 whitespace-pre-line">
            {privacySequence}
          </div>
        )}

        {/* Privacy Input */}
        {showPrivacyInput && (
          <div className="flex items-center">
            <span className="text-green-400 mr-2">{'>'}</span>
            <div className="relative flex items-center">
              <span className="text-green-400 font-mono">
                {userInput.slice(0, cursorPosition)}
                <span className={`${cursorVisible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-100`}>_</span>
                {userInput.slice(cursorPosition)}
              </span>
              <input
                type="text"
                value={userInput}
                onChange={(e) => {
                  setUserInput(e.target.value);
                  setCursorPosition(e.target.selectionStart || 0);
                }}
                onKeyUp={(e) => {
                  setCursorPosition(e.currentTarget.selectionStart || 0);
                }}
                onSelect={(e) => {
                  setCursorPosition(e.currentTarget.selectionStart || 0);
                }}
                onKeyPress={handleKeyPress}
                className="absolute inset-0 bg-transparent text-transparent font-mono outline-none border-none caret-transparent w-full"
                placeholder=""
                autoFocus
                maxLength={10}
                style={{ caretColor: 'transparent' }}
              />
            </div>
          </div>
        )}

        {/* Show privacy selection confirmation */}
        {privacyInputComplete && cookieConsent && (
          <div className="font-mono text-green-400">
            <div>{'>'} {cookieConsent}</div>
            <div>Privacy setting: {cookieConsent === '1' ? 'Accept All' : 'Essential Only'}</div>
          </div>
        )}

        {/* Final Sequence - Instant display */}
        {showFinalSequence && (
          <div className="font-mono text-green-400 whitespace-pre-line">
            {getFinalSequence()}
          </div>
        )}

        {/* Final Input */}
        {showFinalInput && (
          <div className="flex items-center">
            <span className="text-green-400 mr-2">{'>'}</span>
            <div className="relative flex items-center">
              <span className="text-green-400 font-mono">
                {userInput.slice(0, cursorPosition)}
                <span className={`${cursorVisible ? 'opacity-100' : 'opacity-0'} transition-opacity duration-100`}>_</span>
                {userInput.slice(cursorPosition)}
              </span>
              <input
                type="text"
                value={userInput}
                onChange={(e) => {
                  setUserInput(e.target.value);
                  setCursorPosition(e.target.selectionStart || 0);
                }}
                onKeyUp={(e) => {
                  setCursorPosition(e.currentTarget.selectionStart || 0);
                }}
                onSelect={(e) => {
                  setCursorPosition(e.currentTarget.selectionStart || 0);
                }}
                onKeyPress={handleKeyPress}
                className="absolute inset-0 bg-transparent text-transparent font-mono outline-none border-none caret-transparent w-full"
                placeholder=""
                autoFocus
                style={{ caretColor: 'transparent' }}
              />
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default TerminalWelcome;