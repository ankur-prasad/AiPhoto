'use client'

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Typewriter } from './ui/Typewriter';
import InteractiveScrambledText from './ui/interactive-scrambled-text';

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
  const [showTransitionAnimation, setShowTransitionAnimation] = useState(false);
  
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
      // Start transition animation
      setShowTransitionAnimation(true);
      
      // Navigate after animation completes
      setTimeout(() => {
        router.push('/home');
      }, 3000); // 3 second animation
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
    <div className={`min-h-screen bg-black text-green-400 font-mono text-sm p-8 overflow-y-auto flex flex-col justify-end transition-opacity duration-1000 ${
      showTransitionAnimation ? 'opacity-30' : 'opacity-100'
    }`}>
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

        {/* System Initialization - Instant display with interactive scramble effect */}
        {showSystemInit && (
          <InteractiveScrambledText
            radius={70}
            duration={1.0}
            speed={0.6}
            scrambleChars={'.:|-_=+#@$%&*'}
            className="font-mono text-green-400 text-sm whitespace-pre-line"
          >
            {systemInitSequence}
          </InteractiveScrambledText>
        )}

        {/* Loading Items - Instant display with interactive scramble effect */}
        {showLoadingItems && (
          <InteractiveScrambledText
            radius={75}
            duration={1.1}
            speed={0.5}
            scrambleChars={'.:|-_=+#@$%&*'}
            className="font-mono text-green-400 text-sm whitespace-pre-line"
          >
            {loadingItemsSequence}
          </InteractiveScrambledText>
        )}

        {/* Portfolio Header - Instant display with interactive scramble effect */}
        {showPortfolioHeader && (
          <InteractiveScrambledText
            radius={90}
            duration={1.0}
            speed={0.5}
            scrambleChars={'.:|-_=+#@$%&*'}
            className="font-mono text-green-400 text-sm whitespace-pre-line"
          >
            {portfolioHeaderSequence}
          </InteractiveScrambledText>
        )}

        {/* Welcome Text - Instant display with interactive scramble effect */}
        {showWelcomeText && (
          <InteractiveScrambledText
            radius={80}
            duration={1.2}
            speed={0.6}
            scrambleChars={'.:|-_=+#@$%&*'}
            className="font-mono text-green-400 text-sm whitespace-pre-line"
          >
            {welcomeTextSequence}
          </InteractiveScrambledText>
        )}

        {/* Privacy Configuration - Instant display with interactive scramble effect */}
        {showPrivacySequence && (
          <InteractiveScrambledText
            radius={70}
            duration={1.5}
            speed={0.4}
            scrambleChars={'.:|-_=+#@$%&*'}
            className="font-mono text-green-400 text-sm whitespace-pre-line"
          >
            {privacySequence}
          </InteractiveScrambledText>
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
          <InteractiveScrambledText
            radius={100}
            duration={1.3}
            speed={0.5}
            scrambleChars={'.:|-_=+#@$%&*'}
            className="font-mono text-green-400 text-sm whitespace-pre-line"
          >
            {getFinalSequence()}
          </InteractiveScrambledText>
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

        {/* Transition Animation Overlay */}
        {showTransitionAnimation && (
          <div className="fixed inset-0 z-50 pointer-events-none">
            
            {/* Moving Cyan Light Beam that follows border path */}
            <div className="absolute w-4 h-4 animate-border-travel">
              <div className="w-full h-full bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/80" style={{
                filter: 'drop-shadow(0 0 12px rgba(6, 182, 212, 1))'
              }}></div>
            </div>

            {/* Red Dot Formation - appears exactly where beam ends (top center) */}
            <div className="absolute animate-dot-formation" style={{
              top: '8px',
              left: '50%',
              transform: 'translateX(-50%)'
            }}>
              <div className="w-3 h-3 bg-red-500 rounded-full shadow-lg shadow-red-500/50"></div>
            </div>

            {/* Split Animation Lines - emanate from the final dot position */}
            <div className="absolute animate-split-lines" style={{
              top: '8px',
              left: '50%',
              transform: 'translateX(-50%)'
            }}>
              {/* Horizontal split line */}
              <div className="absolute w-0 h-1 bg-gradient-to-r from-red-500 via-orange-400 to-cyan-400 animate-split-horizontal transform -translate-y-0.5 shadow-lg" style={{
                left: '50%',
                transform: 'translateX(-50%) translateY(-50%)'
              }}></div>
              {/* Vertical split line */}
              <div className="absolute h-0 w-1 bg-gradient-to-b from-red-500 via-orange-400 to-cyan-400 animate-split-vertical transform -translate-x-0.5 shadow-lg" style={{
                top: '50%',
                transform: 'translateX(-50%) translateY(-50%)'
              }}></div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default TerminalWelcome;