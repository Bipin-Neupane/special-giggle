export default function FAQ() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Frequently Asked Questions</h1>
      <div className="space-y-6">
        <div className="border-b pb-6">
          <h2 className="text-xl font-semibold mb-2">How do I purchase an ebook?</h2>
          <p className="text-gray-600">Browse our collection, select an ebook, add it to your cart, and complete the checkout process with your preferred payment method.</p>
        </div>
        <div className="border-b pb-6">
          <h2 className="text-xl font-semibold mb-2">What payment methods do you accept?</h2>
          <p className="text-gray-600">We accept Stripe, PayPal, and Paddle for secure payments.</p>
        </div>
        <div className="border-b pb-6">
          <h2 className="text-xl font-semibold mb-2">How can I download my ebook?</h2>
          <p className="text-gray-600">After purchase, you'll receive an email with download links. You can also use the re-download portal by entering your email.</p>
        </div>
        <div className="pb-6">
          <h2 className="text-xl font-semibold mb-2">What formats are available?</h2>
          <p className="text-gray-600">Ebooks are available in PDF, EPUB, and MOBI formats.</p>
        </div>
      </div>
    </div>
  );
}