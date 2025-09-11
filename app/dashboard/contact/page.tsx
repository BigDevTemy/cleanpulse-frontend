'use client'

import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faPhone,
  faEnvelope,
  faMapMarkerAlt,
  faClock,
  faQuestionCircle,
  faPaperPlane,
  faShareAlt,
  faGlobe,
  faHashtag,
  faChevronDown,
  faChevronUp,
  faCheckCircle,
} from '@fortawesome/free-solid-svg-icons'

interface ContactForm {
  name: string
  email: string
  subject: string
  message: string
  inquiryType: string
}

interface FAQ {
  id: string
  question: string
  answer: string
}

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    subject: '',
    message: '',
    inquiryType: 'general',
  })

  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const faqs: FAQ[] = [
    {
      id: '1',
      question: 'How long does laundry service take?',
      answer:
        'Standard service takes 24-48 hours. Express service is available for same-day or next-day pickup with additional fees.',
    },
    {
      id: '2',
      question: 'What payment methods do you accept?',
      answer:
        'We accept cash, card payments, bank transfers, and mobile money (including PayPal and other digital wallets).',
    },
    {
      id: '3',
      question: 'Do you offer pickup and delivery?',
      answer:
        'Yes! We provide free pickup and delivery within Lagos metropolis. Delivery fees may apply for areas outside our primary service zone.',
    },
    {
      id: '4',
      question: 'What if my clothes are damaged?',
      answer:
        'We take great care with your garments. If any damage occurs, we offer full compensation or replacement. Please report any issues within 24 hours of delivery.',
    },
    {
      id: '5',
      question: 'Can I track my order?',
      answer:
        "Yes! You can track your order status in real-time through our app or website. You'll receive SMS and email updates at each stage.",
    },
    {
      id: '6',
      question: 'What services do you offer?',
      answer:
        'We offer wash & fold, dry cleaning, ironing, stain removal, alterations, and specialized care for delicate fabrics.',
    },
  ]

  const contactInfo = [
    {
      icon: faPhone,
      title: 'Phone',
      details: ['+234 801 234 5678', '+234 901 234 5678'],
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
    },
    {
      icon: faEnvelope,
      title: 'Email',
      details: ['support@cleanpulse.com', 'info@cleanpulse.com'],
      color: 'text-green-600',
      bgColor: 'bg-green-100',
    },
    {
      icon: faMapMarkerAlt,
      title: 'Address',
      details: ['123 Victoria Island, Lagos', '456 Ikeja GRA, Lagos'],
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
    },
    {
      icon: faClock,
      title: 'Business Hours',
      details: ['Mon-Fri: 7AM - 8PM', 'Sat-Sun: 8AM - 6PM'],
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
    },
  ]

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsSubmitting(false)
    setSubmitSuccess(true)

    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
      inquiryType: 'general',
    })

    // Hide success message after 5 seconds
    setTimeout(() => setSubmitSuccess(false), 5000)
  }

  const toggleFAQ = (id: string) => {
    setExpandedFAQ(expandedFAQ === id ? null : id)
  }

  return (
    <div className='max-w-6xl mx-auto'>
      <div className='mb-8'>
        <h1 className='text-3xl font-bold text-[var(--foreground)] mb-2'>
          Contact Us
        </h1>
        <p className='text-[var(--foreground)] opacity-70'>
          Get in touch with our team. We're here to help with any questions or
          concerns.
        </p>
      </div>

      <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
        {/* Contact Form */}
        <div className='lg:col-span-2'>
          <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
            <h2 className='text-xl font-semibold text-[var(--foreground)] mb-6'>
              Send us a Message
            </h2>

            {submitSuccess && (
              <div className='mb-6 p-4 bg-green-100 border border-green-200 rounded-lg flex items-center gap-3'>
                <FontAwesomeIcon
                  icon={faCheckCircle}
                  className='w-5 h-5 text-green-600'
                />
                <span className='text-green-800 font-medium'>
                  Thank you! Your message has been sent successfully. We'll get
                  back to you soon.
                </span>
              </div>
            )}

            <form onSubmit={handleSubmit} className='space-y-4'>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                <div>
                  <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                    Full Name *
                  </label>
                  <input
                    type='text'
                    name='name'
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                    placeholder='Your full name'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                    Email Address *
                  </label>
                  <input
                    type='email'
                    name='email'
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                    placeholder='your@email.com'
                  />
                </div>
              </div>

              <div>
                <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                  Inquiry Type
                </label>
                <select
                  name='inquiryType'
                  value={formData.inquiryType}
                  onChange={handleInputChange}
                  className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                >
                  <option value='general'>General Inquiry</option>
                  <option value='order'>Order Support</option>
                  <option value='billing'>Billing Question</option>
                  <option value='complaint'>Service Complaint</option>
                  <option value='feedback'>Feedback</option>
                  <option value='partnership'>Partnership</option>
                </select>
              </div>

              <div>
                <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                  Subject *
                </label>
                <input
                  type='text'
                  name='subject'
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                  className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)]'
                  placeholder='Brief description of your inquiry'
                />
              </div>

              <div>
                <label className='block text-sm font-medium text-[var(--foreground)] mb-1'>
                  Message *
                </label>
                <textarea
                  name='message'
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  rows={5}
                  className='w-full px-3 py-2 border border-[var(--foreground)] border-opacity-30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--primary)] resize-vertical'
                  placeholder='Please provide details about your inquiry...'
                />
              </div>

              <button
                type='submit'
                disabled={isSubmitting}
                className='w-full px-6 py-3 bg-[var(--primary)] text-[var(--background)] rounded-lg hover:bg-[var(--accent)] transition-colors flex items-center justify-center gap-2 font-medium disabled:opacity-50 disabled:cursor-not-allowed'
              >
                {isSubmitting ? (
                  <>
                    <div className='w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin' />
                    Sending...
                  </>
                ) : (
                  <>
                    <FontAwesomeIcon icon={faPaperPlane} className='w-4 h-4' />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Contact Information */}
        <div className='space-y-6'>
          {/* Contact Details */}
          <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
            <h3 className='text-lg font-semibold text-[var(--foreground)] mb-4'>
              Get in Touch
            </h3>
            <div className='space-y-4'>
              {contactInfo.map((info, index) => (
                <div key={index} className='flex items-start gap-3'>
                  <div
                    className={`w-10 h-10 ${info.bgColor} rounded-lg flex items-center justify-center flex-shrink-0`}
                  >
                    <FontAwesomeIcon
                      icon={info.icon}
                      className={`w-5 h-5 ${info.color}`}
                    />
                  </div>
                  <div>
                    <h4 className='font-medium text-[var(--foreground)]'>
                      {info.title}
                    </h4>
                    {info.details.map((detail, idx) => (
                      <p
                        key={idx}
                        className='text-sm text-[var(--foreground)] opacity-70'
                      >
                        {detail}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Social Media */}
          <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
            <h3 className='text-lg font-semibold text-[var(--foreground)] mb-4'>
              Follow Us
            </h3>
            <div className='flex gap-3'>
              <a
                href='#'
                className='w-10 h-10 bg-blue-600 text-white rounded-lg flex items-center justify-center hover:bg-blue-700 transition-colors'
                title='Facebook'
              >
                <FontAwesomeIcon icon={faShareAlt} className='w-5 h-5' />
              </a>
              <a
                href='#'
                className='w-10 h-10 bg-blue-400 text-white rounded-lg flex items-center justify-center hover:bg-blue-500 transition-colors'
                title='Twitter'
              >
                <FontAwesomeIcon icon={faHashtag} className='w-5 h-5' />
              </a>
              <a
                href='#'
                className='w-10 h-10 bg-pink-600 text-white rounded-lg flex items-center justify-center hover:bg-pink-700 transition-colors'
                title='Instagram'
              >
                <FontAwesomeIcon icon={faGlobe} className='w-5 h-5' />
              </a>
            </div>
          </div>

          {/* Quick Response Time */}
          <div className='bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] rounded-xl p-6 text-white'>
            <h3 className='text-lg font-semibold mb-2'>Quick Response</h3>
            <p className='text-sm opacity-90 mb-3'>
              We typically respond to inquiries within 2-4 hours during business
              hours.
            </p>
            <div className='flex items-center gap-2 text-sm'>
              <FontAwesomeIcon icon={faClock} className='w-4 h-4' />
              <span>Average response time: 2 hours</span>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className='mt-12'>
        <div className='bg-[var(--background)] rounded-xl border border-[var(--foreground)] border-opacity-10 shadow-sm p-6'>
          <div className='flex items-center gap-3 mb-6'>
            <FontAwesomeIcon
              icon={faQuestionCircle}
              className='w-6 h-6 text-[var(--primary)]'
            />
            <h2 className='text-xl font-semibold text-[var(--foreground)]'>
              Frequently Asked Questions
            </h2>
          </div>

          <div className='space-y-3'>
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className='border border-[var(--foreground)] border-opacity-10 rounded-lg'
              >
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className='w-full flex items-center justify-between p-4 text-left hover:bg-[var(--dashboard-color1)] hover:bg-opacity-20 transition-colors'
                >
                  <span className='font-medium text-[var(--foreground)]'>
                    {faq.question}
                  </span>
                  <FontAwesomeIcon
                    icon={expandedFAQ === faq.id ? faChevronUp : faChevronDown}
                    className='w-4 h-4 text-[var(--foreground)] opacity-60'
                  />
                </button>
                {expandedFAQ === faq.id && (
                  <div className='px-4 pb-4'>
                    <p className='text-[var(--foreground)] opacity-70 leading-relaxed'>
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
