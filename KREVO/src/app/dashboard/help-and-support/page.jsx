
"use client";

import { useState } from "react";
import {
  Search,
  ChevronDown,
  ChevronUp,
  MessageCircle,
  Mail,
  HelpCircle,
  Send,
  User,
  BookOpen,
  CreditCard,
  Users,
  CalendarCheck,
  CheckCircle2,
} from "lucide-react";

import Sidebar from "../../../features/brands/components/dashboard/Sidebar";
import DashboardHeader from "../../../features/brands/components/dashboard/DashboardHeader";

const faqCategories = [
  { name: "All", icon: HelpCircle },
  { name: "Account", icon: User },
  { name: "Creators", icon: Users },
  { name: "Bookings", icon: CalendarCheck },
  { name: "Payments", icon: CreditCard },
];

const faqs = [
  {
    category: "Account",
    question: "How do I create a KREVO account?",
    answer:
      "You can create your account by registering with your business email and setting a password. Once registered, you can complete your business profile from the Business Profile section.",
  },
  {
    category: "Account",
    question: "How can I update my business profile?",
    answer:
      "Go to Business Profile from the sidebar and click on Edit Profile. You can update your business name, category, contact details, profile image and other information.",
  },
  {
    category: "Creators",
    question: "How can I discover creators?",
    answer:
      "Open Discover Creators from the sidebar. You can explore creator profiles, review their audience insights, check their services and shortlist creators that match your campaign requirements.",
  },
  {
    category: "Creators",
    question: "How can I save a creator?",
    answer:
      "Open a creator profile and use the save or bookmark option. Your saved creators will be available in the My Lists section.",
  },
  {
    category: "Bookings",
    question: "How do I submit a collaboration request?",
    answer:
      "Open a creator profile, select the service you want, continue to checkout, add your campaign details and submit your request. You can track the submitted request in My Requests.",
  },
  {
    category: "Bookings",
    question: "Where can I track my requests?",
    answer:
      "You can view your submitted collaboration requests in the My Requests section. Open an individual request to see its details and current status.",
  },
  {
    category: "Payments",
    question: "How can I check the service price?",
    answer:
      "Each creator profile contains a rate card showing the available services and their prices. Select a service to view its price during the checkout process.",
  },
  {
    category: "Payments",
    question: "When do I need to make a payment?",
    answer:
      "Payment arrangements depend on the collaboration process. Please contact the KREVO support team if you need clarification about a specific booking or payment.",
  },
];

export default function HelpAndSupportPage() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [openFaq, setOpenFaq] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "Account",
    subject: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;

    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingRequests = JSON.parse(
      localStorage.getItem("krevo-support-requests") || "[]"
    );

    const newRequest = {
      id: Date.now(),
      ...formData,
      status: "Submitted",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "krevo-support-requests",
      JSON.stringify([newRequest, ...existingRequests])
    );

    setIsSubmitted(true);

    setFormData({
      name: "",
      email: "",
      category: "Account",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#E6E3D6] text-[#22201E]">
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Dashboard Area */}
      <div className="min-h-screen lg:pl-[238px]">
        {/* Dashboard Navbar */}
        <DashboardHeader
          onMenuClick={() => setIsSidebarOpen(true)}
        />

        {/* Page Content */}
        <main className="px-4 pb-12 pt-24 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">

            {/* Page Heading */}
            <div className="mb-8">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-[#77746C]">
                Support Center
              </p>

              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Help & Support
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-6 text-[#77746C]">
                Find answers to common questions or get in touch with our
                support team. We are here to help you.
              </p>
            </div>

            {/* Support Cards */}
            <div className="mb-10 grid gap-4 sm:grid-cols-2">
              <div className="flex items-start gap-4 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E1DED3]">
                  <MessageCircle size={20} strokeWidth={1.7} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold">
                    Frequently Asked Questions
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[#77746C]">
                    Find quick answers about your account, creators and
                    collaborations.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E1DED3]">
                  <Mail size={20} strokeWidth={1.7} />
                </div>

                <div>
                  <h3 className="text-sm font-semibold">
                    Contact Support
                  </h3>
                  <p className="mt-1 text-xs leading-5 text-[#77746C]">
                    Send us your query and our support team can help you.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <section className="mb-10">
              <div className="mb-5">
                <h2 className="text-lg font-semibold">
                  Frequently Asked Questions
                </h2>
                <p className="mt-1 text-sm text-[#77746C]">
                  Browse common questions or search for something specific.
                </p>
              </div>

              {/* Search */}
              <div className="mb-5 flex items-center gap-3 rounded-xl border border-[#DAD7CB] bg-[#ECEAE2] px-4">
                <Search size={18} className="shrink-0 text-[#77746C]" />

                <input
                  type="text"
                  placeholder="Search your question..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-[#99958B]"
                />
              </div>

              {/* Categories */}
              <div className="mb-5 flex gap-2 overflow-x-auto pb-2">
                {faqCategories.map((category) => {
                  const Icon = category.icon;
                  const isActive = activeCategory === category.name;

                  return (
                    <button
                      key={category.name}
                      onClick={() => {
                        setActiveCategory(category.name);
                        setOpenFaq(null);
                      }}
                      className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-xs font-medium transition ${
                        isActive
                          ? "border-[#22201E] bg-[#22201E] text-[#F7F7F7]"
                          : "border-[#DAD7CB] bg-[#ECEAE2] text-[#77746C] hover:border-[#A9A597] hover:text-[#22201E]"
                      }`}
                    >
                      <Icon size={14} />
                      {category.name}
                    </button>
                  );
                })}
              </div>

              {/* FAQ List */}
              <div className="space-y-3">
                {filteredFaqs.length > 0 ? (
                  filteredFaqs.map((faq, index) => {
                    const isOpen = openFaq === index;

                    return (
                      <div
                        key={faq.question}
                        className="overflow-hidden rounded-xl border border-[#DAD7CB] bg-[#ECEAE2]"
                      >
                        <button
                          onClick={() =>
                            setOpenFaq(isOpen ? null : index)
                          }
                          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                        >
                          <div>
                            <span className="mb-1 block text-[10px] font-medium uppercase tracking-wider text-[#99958B]">
                              {faq.category}
                            </span>

                            <span className="text-sm font-medium">
                              {faq.question}
                            </span>
                          </div>

                          {isOpen ? (
                            <ChevronUp
                              size={18}
                              className="shrink-0 text-[#77746C]"
                            />
                          ) : (
                            <ChevronDown
                              size={18}
                              className="shrink-0 text-[#77746C]"
                            />
                          )}
                        </button>

                        {isOpen && (
                          <div className="border-t border-[#DAD7CB] px-5 py-4">
                            <p className="text-sm leading-7 text-[#77746C]">
                              {faq.answer}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="rounded-xl border border-[#DAD7CB] bg-[#ECEAE2] px-5 py-10 text-center">
                    <BookOpen
                      size={24}
                      className="mx-auto mb-3 text-[#99958B]"
                    />

                    <p className="text-sm font-medium">
                      No questions found
                    </p>

                    <p className="mt-1 text-xs text-[#77746C]">
                      Try another search term or category.
                    </p>
                  </div>
                )}
              </div>
            </section>

            {/* Contact Support Section */}
            <section>
              <div className="mb-5">
                <h2 className="text-lg font-semibold">
                  Contact Support
                </h2>

                <p className="mt-1 text-sm text-[#77746C]">
                  Could not find your answer? Send us a message.
                </p>
              </div>

              <div className="rounded-2xl border border-[#DAD7CB] bg-[#ECEAE2] p-5 sm:p-7">
                {isSubmitted ? (
                  <div className="py-10 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#E1DED3]">
                      <CheckCircle2
                        size={27}
                        className="text-[#426B50]"
                      />
                    </div>

                    <h3 className="text-lg font-semibold">
                      Request Submitted
                    </h3>

                    <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#77746C]">
                      Your support request has been saved successfully.
                      You can submit another request if needed.
                    </p>

                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-6 rounded-lg bg-[#22201E] px-5 py-3 text-xs font-medium text-white transition hover:bg-[#3A3733]"
                    >
                      Submit Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="grid gap-5 sm:grid-cols-2">

                      {/* Name */}
                      <div>
                        <label className="mb-2 block text-xs font-medium">
                          Your Name
                        </label>

                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="Enter your name"
                          required
                          className="h-11 w-full rounded-lg border border-[#DAD7CB] bg-[#F3F1E9] px-4 text-sm outline-none transition placeholder:text-[#A39F94] focus:border-[#77746C]"
                        />
                      </div>

                      {/* Email */}
                      <div>
                        <label className="mb-2 block text-xs font-medium">
                          Email Address
                        </label>

                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="Enter your email"
                          required
                          className="h-11 w-full rounded-lg border border-[#DAD7CB] bg-[#F3F1E9] px-4 text-sm outline-none transition placeholder:text-[#A39F94] focus:border-[#77746C]"
                        />
                      </div>

                      {/* Category */}
                      <div>
                        <label className="mb-2 block text-xs font-medium">
                          Support Category
                        </label>

                        <select
                          name="category"
                          value={formData.category}
                          onChange={handleInputChange}
                          className="h-11 w-full rounded-lg border border-[#DAD7CB] bg-[#F3F1E9] px-4 text-sm outline-none focus:border-[#77746C]"
                        >
                          <option value="Account">Account</option>
                          <option value="Creators">Creators</option>
                          <option value="Bookings">Bookings</option>
                          <option value="Payments">Payments</option>
                          <option value="Other">Other</option>
                        </select>
                      </div>

                      {/* Subject */}
                      <div>
                        <label className="mb-2 block text-xs font-medium">
                          Subject
                        </label>

                        <input
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          placeholder="Enter subject"
                          required
                          className="h-11 w-full rounded-lg border border-[#DAD7CB] bg-[#F3F1E9] px-4 text-sm outline-none transition placeholder:text-[#A39F94] focus:border-[#77746C]"
                        />
                      </div>

                      {/* Message */}
                      <div className="sm:col-span-2">
                        <label className="mb-2 block text-xs font-medium">
                          Your Message
                        </label>

                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Describe your issue or question..."
                          rows={5}
                          required
                          className="w-full resize-none rounded-lg border border-[#DAD7CB] bg-[#F3F1E9] px-4 py-3 text-sm outline-none transition placeholder:text-[#A39F94] focus:border-[#77746C]"
                        />
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="mt-6 flex justify-end">
                      <button
                        type="submit"
                        className="flex items-center justify-center gap-2 rounded-lg bg-[#22201E] px-6 py-3 text-xs font-medium text-white transition hover:bg-[#3A3733]"
                      >
                        <Send size={14} />
                        Submit Request
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </section>

            {/* Bottom Note */}
            <div className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-[#77746C]">
              <MessageCircle size={14} />
              Need more help? Contact the KREVO support team.
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}
