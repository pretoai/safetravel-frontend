
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { LandingFooter } from "@/components/landing/LandingFooter";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <LandingNavbar />
      
      <main className="flex-grow py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold font-montserrat mb-8">Privacy Policy</h1>
          <p className="text-gray-600 mb-8">Last updated: December 25, 2024</p>
          
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4">Introduction</h2>
              <p className="text-gray-700 leading-relaxed">
                At Preto.ai, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and services. We are committed to protecting your personal information and your right to privacy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Information We Collect</h2>
              
              <h3 className="text-xl font-semibold mb-3">Personal Information</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Name, email address, and contact information</li>
                <li>Profile information including travel preferences</li>
                <li>Emergency contact information</li>
                <li>Account credentials and security information</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3">Location Information</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Real-time location data (only when explicitly shared)</li>
                <li>Travel destinations and itinerary information</li>
                <li>Location history for safety analysis purposes</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3">Usage Information</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>App usage patterns and feature interactions</li>
                <li>Device information and technical data</li>
                <li>Safety check-in responses and emergency alerts</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">How We Use Your Information</h2>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Provide personalized safety recommendations and analysis</li>
                <li>Enable safety features including emergency alerts and check-ins</li>
                <li>Facilitate communication with your safety network</li>
                <li>Improve our services and develop new safety features</li>
                <li>Send important safety alerts and service notifications</li>
                <li>Provide customer support and respond to inquiries</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Information Sharing and Disclosure</h2>
              <p className="text-gray-700 mb-4">We do not sell, trade, or otherwise transfer your personal information to third parties except in the following circumstances:</p>
              
              <h3 className="text-xl font-semibold mb-3">With Your Consent</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Sharing location with your designated safety contacts</li>
                <li>Emergency contact notifications during safety alerts</li>
                <li>Community features when you choose to participate</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3">Service Providers</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Third-party services that help us operate our platform</li>
                <li>Analytics providers for improving our services</li>
                <li>Cloud storage and infrastructure providers</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3">Legal Requirements</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>When required by law or legal process</li>
                <li>To protect the rights, property, or safety of our users</li>
                <li>In emergency situations to prevent harm</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Data Security</h2>
              <p className="text-gray-700 mb-4">We implement industry-standard security measures to protect your information:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>End-to-end encryption for sensitive data</li>
                <li>Secure data transmission using SSL/TLS protocols</li>
                <li>Regular security audits and vulnerability assessments</li>
                <li>Access controls and authentication requirements</li>
                <li>Data backup and recovery procedures</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Your Privacy Rights</h2>
              <p className="text-gray-700 mb-4">You have the following rights regarding your personal information:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li><strong>Access:</strong> Request a copy of your personal data</li>
                <li><strong>Correction:</strong> Update or correct inaccurate information</li>
                <li><strong>Deletion:</strong> Request deletion of your personal data</li>
                <li><strong>Portability:</strong> Receive your data in a portable format</li>
                <li><strong>Opt-out:</strong> Withdraw consent for specific data processing</li>
                <li><strong>Location sharing:</strong> Control when and with whom you share location data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Data Retention</h2>
              <p className="text-gray-700">
                We retain your personal information only as long as necessary to provide our services and fulfill the purposes outlined in this policy. When you delete your account, we will delete or anonymize your personal information within 30 days, except where we are required to retain certain information for legal or safety purposes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">International Data Transfers</h2>
              <p className="text-gray-700">
                Your information may be transferred to and processed in countries other than your own. We ensure that such transfers comply with applicable data protection laws and implement appropriate safeguards to protect your information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Children's Privacy</h2>
              <p className="text-gray-700">
                Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If we become aware that we have collected personal information from a child under 13, we will take steps to delete such information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Changes to This Privacy Policy</h2>
              <p className="text-gray-700">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. For significant changes, we will provide additional notice through the app or via email.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
              <p className="text-gray-700 mb-4">
                If you have any questions about this Privacy Policy or our privacy practices, please contact us:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2"><strong>Email:</strong> privacy@preto.ai</p>
                <p className="text-gray-700 mb-2"><strong>Address:</strong> 123 Safety Street, Security City, SC 12345</p>
                <p className="text-gray-700"><strong>Phone:</strong> +1 (555) 123-4567</p>
              </div>
            </section>
          </div>
        </div>
      </main>
      
      <LandingFooter />
    </div>
  );
};

export default PrivacyPolicy;
