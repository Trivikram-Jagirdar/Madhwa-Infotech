import React from 'react';
import { useLocation } from 'react-router-dom';
import AnimatedSection from '../components/AnimatedSection';

const LegalPage = () => {
  const location = useLocation();
  const section = new URLSearchParams(location.search).get('section') || 'privacy';

  return (
    <div className="min-h-screen bg-black pt-32 px-4">
      <div className="max-w-4xl mx-auto">
        {section === 'privacy' ? (
          <AnimatedSection>
            <h1 className="text-4xl md:text-5xl font-bold mb-8">
              Privacy <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Policy</span>
            </h1>
            <div className="prose prose-invert max-w-none">
              <p className="text-gray-300 mb-6">Last updated: September 21, 2025</p>
              
              <h2 className="text-2xl font-semibold mb-4">Introduction</h2>
              <p className="text-gray-300 mb-4">
                Madhwa Infotech ("we", "our", or "us") is committed to protecting the privacy of our clients and users. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your personal information when 
                you use our services, visit our website, or interact with us in any way.
              </p>

              <h2 className="text-2xl font-semibold mb-4">Information We Collect</h2>
              <p className="text-gray-300 mb-4">
                We collect the following types of personal information:
              </p>
              <ul className="list-disc pl-6 text-gray-300 mb-6">
                <li>Name</li>
                <li>Email address</li>
                <li>Phone number</li>
                <li>Service type</li>
                <li>Payment information</li>
              </ul>
              <p className="text-gray-300 mb-4">
                We collect this information through website forms.
              </p>

              <h2 className="text-2xl font-semibold mb-4">Use of Cookies</h2>
              <p className="text-gray-300 mb-4">
                We use cookies and similar tracking technologies on our website. Cookies are small data files 
                that are placed on your device when you visit our website. They help us improve your experience 
                and understand how you interact with our services.
              </p>

              <h2 className="text-2xl font-semibold mb-4">Use of Personal Information</h2>
              <p className="text-gray-300 mb-4">
                We use your personal information for the following purposes:
              </p>
              <ul className="list-disc pl-6 text-gray-300 mb-6">
                <li>To provide and improve our services</li>
                <li>To process payments</li>
                <li>To communicate with you about our services</li>
                <li>To send marketing communications via email and occasional SMS</li>
              </ul>

              <h2 className="text-2xl font-semibold mb-4">Sharing of Personal Information</h2>
              <p className="text-gray-300 mb-4">
                We do not sell your personal information to third parties. We may share your information with 
                service providers who help us operate our business and deliver services to you. All our service 
                providers are GDPR compliant.
              </p>

              <h2 className="text-2xl font-semibold mb-4">Financial Information</h2>
              <p className="text-gray-300 mb-4">
                When you make a payment for our services, we collect financial information. This information is 
                processed securely through our payment processor.
              </p>

              <h2 className="text-2xl font-semibold mb-4">Data Security</h2>
              <p className="text-gray-300 mb-4">
                We follow best cybersecurity practices and ensure that all apps we use are GDPR compliant to protect 
                your personal information from unauthorized access, disclosure, alteration, and destruction.
              </p>

              <h2 className="text-2xl font-semibold mb-4">International Data Transfers</h2>
              <p className="text-gray-300 mb-4">
                As we operate internationally, your information may be transferred to and processed in countries 
                other than your own. We ensure that such transfers comply with applicable data protection laws.
              </p>

              <h2 className="text-2xl font-semibold mb-4">Data Retention</h2>
              <p className="text-gray-300 mb-4">
                We retain your personal information for up to 9 years after our last interaction or the end of our 
                business relationship, unless a longer retention period is required by law.
              </p>

              <h2 className="text-2xl font-semibold mb-4">Your Rights</h2>
              <p className="text-gray-300 mb-4">
                You have the right to:
              </p>
              <ul className="list-disc pl-6 text-gray-300 mb-6">
                <li>Access your personal information</li>
                <li>Correct inaccurate information</li>
                <li>Request deletion of your information</li>
                <li>Opt-out of marketing communications</li>
              </ul>
              <p className="text-gray-300 mb-4">
                To exercise these rights or for any privacy-related concerns, please contact us at contact@madhwainfotech.in.
              </p>

              <h2 className="text-2xl font-semibold mb-4">Marketing Communications</h2>
              <p className="text-gray-300 mb-4">
                We may send you marketing communications via email or SMS. Every marketing message will include an 
                unsubscribe option, allowing you to opt out of future communications.
              </p>

              <h2 className="text-2xl font-semibold mb-4">Changes to This Policy</h2>
              <p className="text-gray-300 mb-4">
                We may update this Privacy Policy from time to time. We will notify you of any significant changes 
                by posting the new Privacy Policy on this page and updating the "Last updated" date.
              </p>

              <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
              <p className="text-gray-300 mb-4">
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <p className="text-gray-300 mb-4">
                Madhwa Infotech<br />
                Email: business@madhwainfotech.com
              </p>
            </div>
          </AnimatedSection>
        ) : (
          <AnimatedSection>
            <h1 className="text-4xl md:text-5xl font-bold mb-8">
              Terms & <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 text-transparent bg-clip-text">Conditions</span>
            </h1>
            <div className="prose prose-invert max-w-none">
              <p className="text-gray-300 mb-6">Last updated: September 21, 2025</p>
              
              <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
              <p className="text-gray-300 mb-4">
                Welcome to Madhwa Infotech ("we," "our," or "us"). These Terms of Service ("Terms") govern your 
                access to and use of our AI solutions, including but not limited to AI chatbot development, 
                AI voice call assistants, and AI business automation ("Services"). By accessing or using our 
                Services, you agree to be bound by these Terms.
              </p>

              <h2 className="text-2xl font-semibold mb-4">2. Services</h2>
              <h3 className="text-xl font-semibold mb-2">2.1. Service Description</h3>
              <p className="text-gray-300 mb-4">
                We provide AI-powered automation and communication solutions, including:
              </p>
              <ul className="list-disc pl-6 text-gray-300 mb-6">
  <li>AI Driven Development Solutions</li>
  <li>AI Data Analytics & Insights</li>
  <li>AI Business Automation</li>
  <li>AI for Marketing & Sales</li>
  <li>Video & Creative Solutions</li>
  <li>Conversational AI Solutions</li>
</ul>

              <h3 className="text-xl font-semibold mb-2">2.2. Service Delivery</h3>
              <p className="text-gray-300 mb-4">
                We will deliver the Services professionally and in accordance with industry standards. We may use 
                subcontractors or third-party service providers to perform certain aspects of the Services, but we 
                remain fully responsible for the delivery of all Services.
              </p>

              <h2 className="text-2xl font-semibold mb-4">3. Client Responsibilities</h2>
              <h3 className="text-xl font-semibold mb-2">3.1. Client Cooperation</h3>
              <p className="text-gray-300 mb-4">
                You agree to provide us with the necessary information, access, and assistance required to perform 
                the Services.
              </p>

              <h3 className="text-xl font-semibold mb-2">3.2. Review and Testing</h3>
              <p className="text-gray-300 mb-4">
                You are responsible for reviewing and testing any deliverables we provide and notifying us of any 
                issues within the timeframe specified in our agreement.
              </p>

              <h2 className="text-2xl font-semibold mb-4">4. Intellectual Property</h2>
              <h3 className="text-xl font-semibold mb-2">4.1. Ownership of Deliverables</h3>
              <p className="text-gray-300 mb-4">
                Upon full payment, you will own all right, title, and interest in and to any deliverables created 
                specifically for you under our agreement, including all Intellectual Property Rights therein, except 
                for any pre-existing or independently developed Contractor IP.
              </p>

              <h3 className="text-xl font-semibold mb-2">4.2. Contractor IP</h3>
              <p className="text-gray-300 mb-4">
                We retain ownership of all pre-existing Intellectual Property Rights owned by us prior to our agreement, 
                as well as any tools, techniques, methods, concepts, and know-how developed by us during the performance 
                of the Services that are of general application and not specific to your business.
              </p>

              <h3 className="text-xl font-semibold mb-2">4.3. License</h3>
              <p className="text-gray-300 mb-4">
                To the extent that any of our IP is incorporated into the deliverables, we grant you a non-exclusive, 
                worldwide, royalty-free, perpetual license to use, reproduce, modify, and distribute such IP solely as 
                part of the deliverables and for your internal business purposes.
              </p>

              <h2 className="text-2xl font-semibold mb-4">5. Confidentiality</h2>
              <h3 className="text-xl font-semibold mb-2">5.1. Confidential Information</h3>
              <p className="text-gray-300 mb-4">
                Each party agrees to keep confidential any non-public information disclosed by the other party in 
                connection with the Services.
              </p>

              <h3 className="text-xl font-semibold mb-2">5.2. Confidentiality Obligation</h3>
              <p className="text-gray-300 mb-4">
                This confidentiality obligation survives the termination of our agreement.
              </p>

              <h2 className="text-2xl font-semibold mb-4">6. Payment</h2>
              <h3 className="text-xl font-semibold mb-2">6.1. Fees</h3>
              <p className="text-gray-300 mb-4">
                You agree to pay the fees as outlined in our service agreements. This may include a one-time payment, 
                a monthly retainer, and/or a custom pricing arrangement based on the scope of services.
              </p>

              <h3 className="text-xl font-semibold mb-2">6.2. Payment Terms</h3>
              <p className="text-gray-300 mb-4">
                Payment terms are as specified in our service agreement.
              </p>

              <h2 className="text-2xl font-semibold mb-4">7. Term and Termination</h2>
              <h3 className="text-xl font-semibold mb-2">7.1. Duration</h3>
              <p className="text-gray-300 mb-4">
                These Terms will remain in effect for the duration of our service agreement.
              </p>

              <h3 className="text-xl font-semibold mb-2">7.2. Termination for Cause</h3>
              <p className="text-gray-300 mb-4">
                Either party may terminate the agreement for cause upon written notice if the other party materially 
                breaches the agreement and fails to cure such breach within the specified notice period.
              </p>

              <h3 className="text-xl font-semibold mb-2">7.3. Termination Without Cause</h3>
              <p className="text-gray-300 mb-4">
                After any initial term, either party may terminate the agreement without cause upon sixty (60) days' 
                written notice.
              </p>

              <h2 className="text-2xl font-semibold mb-4">8. Limitation of Liability</h2>
              <h3 className="text-xl font-semibold mb-2">8.1. No Indirect Damages</h3>
              <p className="text-gray-300 mb-4">
                We will not be liable for any indirect, incidental, special, consequential, or punitive damages, or 
                any loss of profits or revenues.
              </p>

              <h3 className="text-xl font-semibold mb-2">8.2. Liability Cap</h3>
              <p className="text-gray-300 mb-4">
                Our total liability arising out of or related to these Terms will not exceed the total amount paid by 
                you for the Services in the twelve months preceding the event giving rise to the liability.
              </p>

              <h2 className="text-2xl font-semibold mb-4">9. Indemnification</h2>
              <p className="text-gray-300 mb-4">
                Each party agrees to indemnify and hold harmless the other party from and against any third-party claims 
                arising out of or resulting from the indemnifying party's breach of these Terms, negligence, or willful 
                misconduct.
              </p>

              <h2 className="text-2xl font-semibold mb-4">10. Governing Law and Jurisdiction</h2>
              <p className="text-gray-300 mb-4">
                These Terms shall be governed by and construed in accordance with the laws of India. Any legal action or 
                proceeding arising out of or relating to these Terms shall be brought exclusively in the courts of 
                Bangalore, Karnataka.
              </p>

              <h2 className="text-2xl font-semibold mb-4">11. Modifications to Terms</h2>
              <p className="text-gray-300 mb-4">
                We reserve the right to modify these Terms at any time. We will provide notice of any material changes. 
                Your continued use of the Services after such modifications will constitute your acceptance of the 
                updated Terms.
              </p>

              <h2 className="text-2xl font-semibold mb-4">12. Contact Information</h2>
              <p className="text-gray-300 mb-4">
                If you have any questions about these Terms, please contact us at:
              </p>
              <p className="text-gray-300 mb-4">
                Madhwa Infotech<br />
                Email: business@madhwainfotech.com
              </p>
              <p className="text-gray-300 mb-4">
                By using our Services, you acknowledge that you have read and understood these Terms and agree to be 
                bound by them.
              </p>
            </div>
          </AnimatedSection>
        )}
      </div>
    </div>
  );
};

export default LegalPage;