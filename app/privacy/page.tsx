export default function Privacy() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
      <div className="space-y-6">
        <p className="text-gray-600 mb-4">
          Your privacy is important to us. This privacy policy explains how we collect, use, and protect your information.
        </p>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Information We Collect</h2>
          <p className="text-gray-600">
            We collect personal information such as your email address when you make a purchase or contact us.
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">How We Use Your Information</h2>
          <p className="text-gray-600">
            We use your information to process orders, send confirmations, and provide customer support.
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Data Security</h2>
          <p className="text-gray-600">
            We implement reasonable security measures to protect your personal information.
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Your Rights</h2>
          <p className="text-gray-600">
            You have the right to access, update, or delete your personal information. Contact us for assistance.
          </p>
        </div>
      </div>
    </div>
  );
}