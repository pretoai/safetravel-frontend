
import { LandingNavbar } from "@/components/landing/LandingNavbar";
import { LandingFooter } from "@/components/landing/LandingFooter";

const CookiePolicy = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <LandingNavbar />
      
      <main className="flex-grow py-16 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-4xl font-bold font-montserrat mb-8">Cookie Policy</h1>
          <p className="text-gray-600 mb-8">Last updated: December 25, 2024</p>
          
          <div className="prose prose-lg max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-4">What Are Cookies</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Cookies are small text files that are stored on your device when you visit our website or use our mobile application. 
                They help us provide you with a better experience by remembering your preferences and understanding how you use our service.
              </p>
              <p className="text-gray-700 leading-relaxed">
                This Cookie Policy explains what cookies are, how we use them, the types of cookies we use, 
                and how you can control cookie preferences.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">How We Use Cookies</h2>
              <p className="text-gray-700 mb-4">We use cookies for several purposes:</p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li><strong>Essential functionality:</strong> To enable core features of our safety platform</li>
                <li><strong>Security:</strong> To protect your account and detect fraudulent activity</li>
                <li><strong>Preferences:</strong> To remember your settings and customizations</li>
                <li><strong>Analytics:</strong> To understand how our service is used and improve it</li>
                <li><strong>Safety features:</strong> To maintain your safety network connections</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Types of Cookies We Use</h2>
              
              <h3 className="text-xl font-semibold mb-3">Essential Cookies</h3>
              <div className="bg-blue-50 p-4 rounded-lg mb-4">
                <p className="text-gray-700 mb-2"><strong>Purpose:</strong> These cookies are necessary for the basic functionality of our service.</p>
                <p className="text-gray-700 mb-2"><strong>Examples:</strong> Authentication, security, load balancing</p>
                <p className="text-gray-700"><strong>Can be disabled:</strong> No - these are required for the service to work</p>
              </div>

              <h3 className="text-xl font-semibold mb-3">Functional Cookies</h3>
              <div className="bg-green-50 p-4 rounded-lg mb-4">
                <p className="text-gray-700 mb-2"><strong>Purpose:</strong> These cookies enable enhanced functionality and personalization.</p>
                <p className="text-gray-700 mb-2"><strong>Examples:</strong> Language preferences, safety settings, theme choices</p>
                <p className="text-gray-700"><strong>Can be disabled:</strong> Yes - but may affect your experience</p>
              </div>

              <h3 className="text-xl font-semibold mb-3">Analytics Cookies</h3>
              <div className="bg-yellow-50 p-4 rounded-lg mb-4">
                <p className="text-gray-700 mb-2"><strong>Purpose:</strong> These cookies help us understand how users interact with our service.</p>
                <p className="text-gray-700 mb-2"><strong>Examples:</strong> Page views, feature usage, error tracking</p>
                <p className="text-gray-700"><strong>Can be disabled:</strong> Yes - this won't affect core functionality</p>
              </div>

              <h3 className="text-xl font-semibold mb-3">Performance Cookies</h3>
              <div className="bg-purple-50 p-4 rounded-lg mb-4">
                <p className="text-gray-700 mb-2"><strong>Purpose:</strong> These cookies help us optimize the performance of our service.</p>
                <p className="text-gray-700 mb-2"><strong>Examples:</strong> Load times, error rates, feature responsiveness</p>
                <p className="text-gray-700"><strong>Can be disabled:</strong> Yes - but may result in slower performance</p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Third-Party Cookies</h2>
              <p className="text-gray-700 mb-4">
                We may also use third-party services that place cookies on your device. These include:
              </p>
              
              <h3 className="text-xl font-semibold mb-3">Analytics Services</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Google Analytics (for understanding user behavior)</li>
                <li>Mixpanel (for feature usage tracking)</li>
                <li>Hotjar (for user experience improvements)</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3">Infrastructure Services</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>Content Delivery Networks (for faster loading)</li>
                <li>Cloud hosting providers (for service reliability)</li>
                <li>Security services (for fraud prevention)</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3">Communication Services</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Customer support chat widgets</li>
                <li>Email service providers</li>
                <li>Push notification services</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Managing Cookie Preferences</h2>
              
              <h3 className="text-xl font-semibold mb-3">Browser Settings</h3>
              <p className="text-gray-700 mb-4">
                Most web browsers allow you to control cookies through their settings. You can:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
                <li>View what cookies are stored on your device</li>
                <li>Delete existing cookies</li>
                <li>Block future cookies from being set</li>
                <li>Set exceptions for specific websites</li>
              </ul>

              <h3 className="text-xl font-semibold mb-3">Mobile App Settings</h3>
              <p className="text-gray-700 mb-4">
                In our mobile app, you can manage data and privacy preferences through:
              </p>
              <ul className="list-disc list-inside text-gray-700 space-y-2">
                <li>Settings {`>`} Privacy {`>`} Data Collection</li>
                <li>Settings {`>`} Analytics {`>`} Usage Data</li>
                <li>Settings {`>`} Personalization {`>`} Preferences</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Cookie Retention</h2>
              <p className="text-gray-700 mb-4">
                Different types of cookies are stored for different periods:
              </p>
              
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-gray-300">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-300 px-4 py-2 text-left">Cookie Type</th>
                      <th className="border border-gray-300 px-4 py-2 text-left">Retention Period</th>
                      <th className="border border-gray-300 px-4 py-2 text-left">Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">Session Cookies</td>
                      <td className="border border-gray-300 px-4 py-2">Until browser closes</td>
                      <td className="border border-gray-300 px-4 py-2">Temporary functionality</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">Authentication</td>
                      <td className="border border-gray-300 px-4 py-2">30 days</td>
                      <td className="border border-gray-300 px-4 py-2">Keep you logged in</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">Preferences</td>
                      <td className="border border-gray-300 px-4 py-2">1 year</td>
                      <td className="border border-gray-300 px-4 py-2">Remember your settings</td>
                    </tr>
                    <tr>
                      <td className="border border-gray-300 px-4 py-2">Analytics</td>
                      <td className="border border-gray-300 px-4 py-2">2 years</td>
                      <td className="border border-gray-300 px-4 py-2">Understand usage patterns</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Impact of Disabling Cookies</h2>
              <p className="text-gray-700 mb-4">
                If you choose to disable certain types of cookies, it may impact your experience:
              </p>
              
              <div className="bg-orange-50 border-l-4 border-orange-400 p-6">
                <h3 className="text-lg font-semibold text-orange-800 mb-3">Disabling Essential Cookies</h3>
                <ul className="list-disc list-inside text-orange-700 space-y-1">
                  <li>You may not be able to log in or access your account</li>
                  <li>Safety features may not work properly</li>
                  <li>The service may become unavailable</li>
                </ul>
              </div>

              <div className="bg-blue-50 border-l-4 border-blue-400 p-6 mt-4">
                <h3 className="text-lg font-semibold text-blue-800 mb-3">Disabling Functional Cookies</h3>
                <ul className="list-disc list-inside text-blue-700 space-y-1">
                  <li>Your preferences won't be saved</li>
                  <li>You may need to reconfigure settings frequently</li>
                  <li>Personalized features may not work</li>
                </ul>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Updates to This Policy</h2>
              <p className="text-gray-700">
                We may update this Cookie Policy from time to time to reflect changes in our practices or for legal reasons. 
                When we make changes, we will update the "Last updated" date at the top of this policy and notify you through our service.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-4">Contact Us About Cookies</h2>
              <p className="text-gray-700 mb-4">
                If you have any questions about our use of cookies or this Cookie Policy, please contact us:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="text-gray-700 mb-2"><strong>Email:</strong> privacy@preto.ai</p>
                <p className="text-gray-700 mb-2"><strong>Subject:</strong> Cookie Policy Question</p>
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

export default CookiePolicy;
