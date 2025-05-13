
export const faqs = [
  {
    name: "Account & Profile",
    icon: "User",
    type: "general",
    questions: [
      {
        question: "How do I create an account?",
        answer: "To create an account, tap the 'Sign Up' button on the welcome screen. You'll need to provide your email address, create a password, and complete your safety profile to get started. We recommend using a strong, unique password for your account security.",
        relatedQuestions: ["How do I reset my password?", "What information is in my safety profile?"]
      },
      {
        question: "What information is in my safety profile?",
        answer: "Your safety profile includes your emergency contacts, travel preferences, medical information (optional), and safety comfort levels. This information helps us provide personalized safety recommendations and emergency assistance when needed. All your data is encrypted and securely stored.",
        relatedQuestions: ["How do I update my emergency contacts?", "Who can see my safety profile information?"]
      },
      {
        question: "How do I reset my password?",
        answer: "If you've forgotten your password, tap 'Forgot Password' on the login screen. We'll send a password reset link to your registered email address. For security reasons, the link expires after 24 hours. If you're still logged in and want to change your password, go to Settings > Account > Change Password.",
        relatedQuestions: ["How do I update my email address?", "What if I don't receive the password reset email?"]
      }
    ]
  },
  {
    name: "Safety Features",
    icon: "Shield",
    type: "preventative",
    questions: [
      {
        question: "How do automatic safety check-ins work?",
        answer: "Automatic safety check-ins send scheduled notifications asking if you're okay. If you don't respond within your selected timeframe, the app can notify your emergency contacts and share your last known location with them. You can configure check-in frequency, response time windows, and escalation procedures in Settings > Safety Network > Check-Ins.",
        relatedQuestions: ["How do I set up emergency contacts?", "What happens if I miss a check-in?"]
      },
      {
        question: "How do I set up my Safety Network?",
        answer: "Go to Settings > Safety Network to add trusted contacts to your safety circle. You'll need their name, relationship to you, and contact information. They'll receive a verification request to confirm their role. You can set different permission levels for each contact, determining what information they can access and when.",
        relatedQuestions: ["Can I temporarily disable safety alerts?", "How many contacts can I add to my Safety Network?"]
      },
      {
        question: "What safety information is available for destinations?",
        answer: "For each destination, we provide safety scores, neighborhood-level safety maps, local emergency numbers, cultural safety tips for women travelers, common scams to avoid, and recommended safe transit options. This information is gathered from official sources, local safety experts, and aggregated user experiences.",
        relatedQuestions: ["How often is safety information updated?", "Can I contribute safety tips for locations?"]
      }
    ]
  },
  {
    name: "Using the App",
    icon: "Settings",
    type: "general",
    questions: [
      {
        question: "How do I plan a new trip?",
        answer: "From your Dashboard, tap the '+' button and select 'New Trip'. Enter your destination, travel dates, and accommodation details if known. The app will automatically generate safety recommendations, local emergency information, and cultural guidance for your destination. You can save multiple destinations within one trip for multi-city journeys.",
        relatedQuestions: ["Can I share my trip details with others?", "How do I edit or cancel a planned trip?"]
      },
      {
        question: "How can I search for safe accommodations?",
        answer: "Use the Search tab and select 'Accommodations' as your category. You can filter results by safety scores, women-friendly certifications, neighborhood safety ratings, and amenities important for safety (like 24-hour front desk or secure entry). Each listing includes safety reviews from other women travelers.",
        relatedQuestions: ["What do the safety scores mean?", "How are accommodations verified as women-friendly?"]
      },
      {
        question: "Can I use the app offline?",
        answer: "Yes, critical safety features work offline. Before traveling to areas with limited connectivity, go to Settings > App Preferences > Offline Mode and download your destination data. Emergency contacts, local emergency numbers, safety maps, and basic translation phrases will be available offline. Location sharing and check-ins will sync when connectivity resumes.",
        relatedQuestions: ["How much storage space does offline data use?", "Will my check-ins still work offline?"]
      }
    ]
  },
  {
    name: "Privacy & Security",
    icon: "Lock",
    type: "critical",
    questions: [
      {
        question: "Who can see my location?",
        answer: "Your location is only shared with people you explicitly authorize. Go to Settings > Privacy > Location Sharing to configure who can see your location and when. Options include: 'Always' (they can check anytime), 'Only when sharing' (manual activation), 'Only in emergencies' (when SOS is activated or check-ins are missed), or 'Never'. You can also set time limits for temporary location sharing.",
        relatedQuestions: ["How accurate is the location sharing?", "Can I stop sharing my location immediately?"]
      },
      {
        question: "How is my personal information protected?",
        answer: "All personal data is encrypted both in transit and at rest using industry-standard encryption protocols. We use multi-factor authentication, regular security audits, and strict access controls. Your sensitive information (like emergency contacts and medical details) is stored separately from your basic account information with additional encryption layers.",
        relatedQuestions: ["Can I delete my data from the app?", "Do you share my data with third parties?"]
      },
      {
        question: "What happens if my phone is stolen while traveling?",
        answer: "If your phone is stolen, log into your account from another device or computer and go to Settings > Privacy > Remote Actions. From there, you can log out your missing device, revoke its access to your account, and enable stealth mode to hide your personal information. We recommend setting up a remote wipe feature in advance through your device's native features (Find My iPhone or Android Device Manager).",
        relatedQuestions: ["Should I use biometric authentication?", "How do I report unauthorized account access?"]
      }
    ]
  },
  {
    name: "Emergency Assistance",
    icon: "AlertTriangle",
    type: "emergency",
    questions: [
      {
        question: "How do I activate the SOS feature?",
        answer: "In an emergency, press and hold the SOS button on the home screen for 3 seconds, or rapidly press your device's power button 5 times (if configured in settings). This will alert your emergency contacts with your location and activate the emergency protocol you've set up. If available in your region, you can also opt to automatically connect with local emergency services or our 24/7 support team.",
        relatedQuestions: ["Can I silently activate the SOS feature?", "What information is shared when I use SOS?"]
      },
      {
        question: "What should I do if I feel unsafe but it's not an emergency?",
        answer: "Use the 'Feeling Unsafe' button in the app to activate increased monitoring without triggering a full emergency response. This puts the app in heightened awareness mode, decreases the threshold for missed check-ins, and gives you quick access to safety resources. You can also use the 'Walk With Me' feature that provides virtual companionship and ready access to emergency features while moving through areas where you feel uncomfortable.",
        relatedQuestions: ["How do I use the 'Walk With Me' feature?", "Can I set up custom safety triggers?"]
      },
      {
        question: "How do I access local emergency numbers while traveling?",
        answer: "Local emergency numbers are always displayed on your destination safety card, accessible from your trip details or by searching for your current location. For quick access, you can add emergency numbers to your home screen widget or access them from the lock screen shortcut (if enabled). All emergency numbers are available offline once you've downloaded the destination data.",
        relatedQuestions: ["Does the app call emergency services directly?", "Are embassy contacts included in emergency numbers?"]
      }
    ]
  }
];
