
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { LandingFooter } from "@/components/landing/LandingFooter";

const TermsOfService = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <LandingNavbar />
      
      <main className="flex-grow py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold font-montserrat mb-8">Terms of Service</h1>
          <p className="text-gray-600 mb-8">Last updated: December 25, 2024</p>
          
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4">Agreement to Terms</h2>
              <p className="text-gray-700 leading-relaxed">
                By accessing and using Preto.ai's mobile application and services, you accept and agree to be bound by the terms and provision of this agreement. These Terms of Service govern your use of our safety-focused travel platform designed for women travelers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Description of Service</h2>
              <p className="text-gray-700 mb-4">
                Preto.ai provides a safety-focused travel platform that includes:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>AI-powered safety analysis and recommendations</li>
                <li>Location sharing and emergency alert features</li>
                <li>Travel planning and safety network tools</li>
                <li>Community features for women travelers</li>
                <li>Destination safety information and cultural guidance</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">User Responsibilities</h2>
              
              <h3 className="text-xl font-semibold mb-3">Account Security</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>You are responsible for maintaining the confidentiality of your account credentials</li>
                <li>You must notify us immediately of any unauthorized use of your account</li>
                <li>You are responsible for all activities that occur under your account</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3">Acceptable Use</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Use the service only for lawful purposes</li>
                <li>Provide accurate and truthful information</li>
                <li>Respect other users' privacy and safety</li>
                <li>Do not share false safety information</li>
                <li>Do not use the service to harass or harm others</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3">Prohibited Activities</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Sharing false or misleading safety information</li>
                <li>Attempting to gain unauthorized access to the system</li>
                <li>Using the service for commercial purposes without permission</li>
                <li>Transmitting viruses or other harmful code</li>
                <li>Violating any applicable laws or regulations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Safety Disclaimers</h2>
              
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-6">
                <h3 className="text-xl font-semibold text-yellow-800 mb-3">Important Safety Notice</h3>
                <p className="text-yellow-700">
                  While Preto.ai provides safety information and tools, we cannot guarantee your safety during travel. 
                  Users are responsible for their own safety decisions and should always exercise personal judgment and caution.
                </p>
              </div>

              <h3 className="text-xl font-semibold mb-3">Limitations of Safety Information</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Safety information is provided for general guidance only</li>
                <li>Conditions can change rapidly and information may become outdated</li>
                <li>Local circumstances may differ from general safety assessments</li>
                <li>Users should verify information with official sources</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3">Emergency Services</h3>
              <p className="text-gray-700 mb-4">
                Preto.ai's emergency features are supplementary tools and do not replace official emergency services. 
                In genuine emergencies, always contact local emergency services immediately.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Privacy and Data</h2>
              <p className="text-gray-700 mb-4">
                Your privacy is important to us. Our Privacy Policy explains how we collect, use, and protect your information. 
                By using our service, you agree to the collection and use of information in accordance with our Privacy Policy.
              </p>
              
              <h3 className="text-xl font-semibold mb-3">Location Data</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Location sharing is optional and controlled by you</li>
                <li>You can revoke location access at any time</li>
                <li>Location data is only shared with your designated contacts</li>
                <li>We implement strong security measures to protect location data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Subscription and Payment Terms</h2>
              
              <h3 className="text-xl font-semibold mb-3">Subscription Plans</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Subscriptions are billed in advance on a monthly or annual basis</li>
                <li>Subscriptions automatically renew unless cancelled</li>
                <li>You can cancel your subscription at any time</li>
                <li>Refunds are provided according to our refund policy</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3">Free Trial</h3>
              <p className="text-gray-700 mb-4">
                New users may be eligible for a free trial period. At the end of the trial, 
                your subscription will automatically begin unless you cancel before the trial ends.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Intellectual Property</h2>
              <p className="text-gray-700 mb-4">
                The Preto.ai service, including all content, features, and functionality, 
                is owned by Preto.ai and is protected by copyright, trademark, and other intellectual property laws.
              </p>
              
              <h3 className="text-xl font-semibold mb-3">License to Use</h3>
              <p className="text-gray-700 mb-4">
                We grant you a limited, non-exclusive, non-transferable license to use our service 
                for personal, non-commercial purposes in accordance with these terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Limitation of Liability</h2>
              <p className="text-gray-700 mb-4">
                To the fullest extent permitted by law, Preto.ai shall not be liable for any indirect, 
                incidental, special, consequential, or punitive damages, including but not limited to:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Loss of profits, data, or business opportunities</li>
                <li>Personal injury or property damage</li>
                <li>Travel-related incidents or emergencies</li>
                <li>Reliance on safety information provided through the service</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Indemnification</h2>
              <p className="text-gray-700">
                You agree to indemnify and hold harmless Preto.ai from any claims, damages, or expenses 
                arising from your use of the service, violation of these terms, or infringement of any rights of another.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Termination</h2>
              <p className="text-gray-700 mb-4">
                We may terminate or suspend your account and access to the service immediately, 
                without prior notice, for conduct that we believe violates these Terms of Service or is harmful to other users.
              </p>
              
              <h3 className="text-xl font-semibold mb-3">Effect of Termination</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Your right to use the service will cease immediately</li>
                <li>We may delete your account and data</li>
                <li>Certain provisions of these terms will survive termination</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Changes to Terms</h2>
              <p className="text-gray-700">
                We reserve the right to modify these Terms of Service at any time. 
                We will notify users of significant changes through the app or via email. 
                Continued use of the service after changes constitutes acceptance of the new terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Governing Law</h2>
              <p className="text-gray-700">
                These Terms of Service are governed by and construed in accordance with the laws of [Jurisdiction], 
                without regard to its conflict of law principles.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Contact Information</h2>
              <p className="text-gray-700 mb-4">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2"><strong>Email:</strong> legal@preto.ai</p>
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

export default TermsOfService;
