export default function Terms() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Terms of Service</h1>
      <div className="space-y-6">
        <p className="text-gray-600 mb-4">
          These terms of service outline the rules and regulations for the use of our ebook platform.
        </p>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Use of the Service</h2>
          <p className="text-gray-600">
            By accessing our website, you agree to be bound by these terms. You must not use the service for any unlawful purpose.
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Purchases</h2>
          <p className="text-gray-600">
            All purchases are final. We reserve the right to refuse service to anyone for any reason.
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Refunds</h2>
          <p className="text-gray-600">
            Refunds are available within 7 days for digital products if not downloaded.
          </p>
        </div>
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Governing Law</h2>
          <p className="text-gray-600">
            These terms are governed by the laws of [Your Country].
          </p>
        </div>
      </div>
    </div>
  );
}