import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { ScrollReveal } from '../components/ScrollReveal';

interface ContactPageProps {
  preselectedService?: string;
}

interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  propertyType: 'Residential Home' | 'Commercial Facility' | 'Multi-Family / HOA';
  serviceType: string;
  preferredWindow: string;
  details: string;
}

type FormErrors = Partial<Record<keyof ContactFormData, string>>;

const SERVICE_OPTIONS = [
  'Water Softener Installation',
  'Routine Maintenance Programs',
  'Resin Media Replacement',
  'Valve & Tank Repairs',
  'Water Hardness & Chemistry Audit',
];

const INITIAL_FORM: ContactFormData = {
  fullName: '',
  email: '',
  phone: '',
  propertyType: 'Residential Home',
  serviceType: 'Water Softener Installation',
  preferredWindow: 'Next Available Morning (8:00 AM – 12:00 PM)',
  details: '',
};

export const ContactPage: React.FC<ContactPageProps> = ({ preselectedService }) => {
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactFormData, boolean>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      const matched = SERVICE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(preselectedService.toLowerCase().split(' ')[0])
      );
      if (matched) {
        setFormData((prev) => ({ ...prev, serviceType: matched }));
      }
    }
  }, [preselectedService]);

  const validateField = (name: keyof ContactFormData, value: string): string | undefined => {
    const trimmed = value.trim();
    if (name === 'fullName') {
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Name must be at least 2 characters.';
    }
    if (name === 'email') {
      if (!trimmed) return 'Please enter your email address.';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmed)) return 'Please enter a valid email address (e.g., name@domain.com).';
    }
    if (name === 'phone') {
      if (!trimmed) return 'Please enter a contact phone number.';
      const digits = trimmed.replace(/\D/g, '');
      if (digits.length < 10) return 'Please enter a valid 10-digit phone number.';
    }
    if (name === 'details') {
      if (!trimmed) return 'Please describe your water hardness concern, valve model, or project scope.';
      if (trimmed.length < 15) return 'Please provide at least 15 characters so our technician can prepare.';
    }
    return undefined;
  };

  const validateAll = (data: ContactFormData): FormErrors => {
    const nextErrors: FormErrors = {};
    (['fullName', 'email', 'phone', 'details'] as (keyof ContactFormData)[]).forEach((field) => {
      const err = validateField(field, data[field]);
      if (err) nextErrors[field] = err;
    });
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const key = name as keyof ContactFormData;
    const updated = { ...formData, [key]: value };
    setFormData(updated);
    if (touched[key]) {
      setErrors((prev) => ({ ...prev, [key]: validateField(key, value) }));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const key = e.target.name as keyof ContactFormData;
    setTouched((prev) => ({ ...prev, [key]: true }));
    setErrors((prev) => ({ ...prev, [key]: validateField(key, formData[key]) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateAll(formData);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      details: true,
    });

    if (Object.keys(validationErrors).length === 0) {
      const refCode = `WS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmittedRef(refCode);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setErrors({});
    setTouched({});
    setSubmittedRef(null);
  };

  return (
    <div className="pb-16">
      {/* Header */}
      <section className="bg-[#3B4953] text-white py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-[#C5DAC1] mb-3">
            Service Dispatch &amp; Water Testing
          </p>
          <h1
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-3xl leading-tight mb-5"
            style={{ textWrap: 'balance' }}
          >
            Schedule Your Water Softener Assessment or Service Visit
          </h1>
          <p className="text-base sm:text-lg text-[#EBF4DD]/85 max-w-2xl leading-relaxed">
            Submit your property and system details below. A certified technician will confirm your
            appointment window within two business hours—or call our priority dispatch line for
            urgent valve leaks.
          </p>
        </div>
      </section>

      {/* Main Contact Split */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Column */}
            <ScrollReveal className="lg:col-span-7">
              <div className="bg-white rounded-xl border border-[#3B4953]/12 p-6 sm:p-8 lg:p-10">
                {submittedRef ? (
                  <div role="status" aria-live="polite" className="py-4">
                    <div className="inline-flex items-center gap-2 text-[#45604D] font-semibold text-sm mb-3">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                      <span>Service Request Confirmed</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#3B4953] mb-3">
                      Thank you, {formData.fullName}.
                    </h2>
                    <p className="text-sm sm:text-base text-[#51626D] leading-relaxed mb-6">
                      Your request has been logged with our dispatch desk under reference{' '}
                      <span className="font-mono-tech font-semibold text-[#3B4953]">
                        {submittedRef}
                      </span>
                      . A WQA-certified specialist will contact you at{' '}
                      <span className="font-medium text-[#3B4953]">{formData.phone}</span> or{' '}
                      <span className="font-medium text-[#3B4953]">{formData.email}</span> within 2
                      business hours.
                    </p>

                    <dl className="bg-[#F5F9EE] rounded-lg border border-[#3B4953]/12 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm mb-7">
                      <div>
                        <dt className="text-xs text-[#51626D]">Requested Service</dt>
                        <dd className="font-semibold text-[#3B4953] mt-0.5">
                          {formData.serviceType}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-[#51626D]">Property Classification</dt>
                        <dd className="font-semibold text-[#3B4953] mt-0.5">
                          {formData.propertyType}
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-xs text-[#51626D]">Preferred Arrival Window</dt>
                        <dd className="font-semibold text-[#3B4953] mt-0.5">
                          {formData.preferredWindow}
                        </dd>
                      </div>
                    </dl>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 text-sm font-semibold text-white bg-[#5A7863] hover:bg-[#45604D] rounded-lg transition-colors cursor-pointer"
                    >
                      Submit Another Request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-[#3B4953] mb-1">
                        Service &amp; Quote Request Form
                      </h2>
                      <p className="text-sm text-[#51626D]">
                        Fields marked with an asterisk (*) are required for accurate dispatch.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Full Name */}
                      <div>
                        <label
                          htmlFor="contact-fullName"
                          className="block text-sm font-medium text-[#3B4953] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-fullName"
                          name="fullName"
                          type="text"
                          autoComplete="name"
                          value={formData.fullName}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                          placeholder="Jordan Callahan"
                          className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#3B4953] placeholder:text-[#51626D]/60 focus:outline-none focus:ring-2 focus:ring-[#5A7863] ${
                            errors.fullName ? 'border-red-700' : 'border-[#3B4953]/25'
                          }`}
                        />
                        {errors.fullName && (
                          <p
                            id="error-fullName"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-800"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-sm font-medium text-[#3B4953] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'error-email' : undefined}
                          placeholder="jordan@company.com"
                          className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#3B4953] placeholder:text-[#51626D]/60 focus:outline-none focus:ring-2 focus:ring-[#5A7863] ${
                            errors.email ? 'border-red-700' : 'border-[#3B4953]/25'
                          }`}
                        />
                        {errors.email && (
                          <p
                            id="error-email"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-800"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="block text-sm font-medium text-[#3B4953] mb-1.5"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="contact-phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'error-phone' : undefined}
                          placeholder="(503) 555-0148"
                          className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#3B4953] placeholder:text-[#51626D]/60 focus:outline-none focus:ring-2 focus:ring-[#5A7863] ${
                            errors.phone ? 'border-red-700' : 'border-[#3B4953]/25'
                          }`}
                        />
                        {errors.phone && (
                          <p
                            id="error-phone"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-800"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.phone}</span>
                          </p>
                        )}
                      </div>

                      {/* Property Type */}
                      <div>
                        <label
                          htmlFor="contact-propertyType"
                          className="block text-sm font-medium text-[#3B4953] mb-1.5"
                        >
                          Property Type
                        </label>
                        <select
                          id="contact-propertyType"
                          name="propertyType"
                          value={formData.propertyType}
                          onChange={handleChange}
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#3B4953]/25 bg-white text-[#3B4953] focus:outline-none focus:ring-2 focus:ring-[#5A7863]"
                        >
                          <option value="Residential Home">Residential Home</option>
                          <option value="Commercial Facility">Commercial Facility</option>
                          <option value="Multi-Family / HOA">Multi-Family / HOA</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      {/* Service Needed */}
                      <div>
                        <label
                          htmlFor="contact-serviceType"
                          className="block text-sm font-medium text-[#3B4953] mb-1.5"
                        >
                          Service Needed
                        </label>
                        <select
                          id="contact-serviceType"
                          name="serviceType"
                          value={formData.serviceType}
                          onChange={handleChange}
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#3B4953]/25 bg-white text-[#3B4953] focus:outline-none focus:ring-2 focus:ring-[#5A7863]"
                        >
                          {SERVICE_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Preferred Window */}
                      <div>
                        <label
                          htmlFor="contact-preferredWindow"
                          className="block text-sm font-medium text-[#3B4953] mb-1.5"
                        >
                          Preferred Arrival Window
                        </label>
                        <select
                          id="contact-preferredWindow"
                          name="preferredWindow"
                          value={formData.preferredWindow}
                          onChange={handleChange}
                          className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-[#3B4953]/25 bg-white text-[#3B4953] focus:outline-none focus:ring-2 focus:ring-[#5A7863]"
                        >
                          <option value="Next Available Morning (8:00 AM – 12:00 PM)">
                            Next Available Morning (8:00 AM – 12:00 PM)
                          </option>
                          <option value="Next Available Afternoon (12:00 PM – 5:00 PM)">
                            Next Available Afternoon (12:00 PM – 5:00 PM)
                          </option>
                          <option value="Urgent / Same-Day Leak Dispatch">
                            Urgent / Same-Day Leak Dispatch
                          </option>
                          <option value="Commercial Scheduled Maintenance Quote">
                            Commercial Scheduled Maintenance Quote
                          </option>
                        </select>
                      </div>
                    </div>

                    {/* Project / System Details */}
                    <div>
                      <label
                        htmlFor="contact-details"
                        className="block text-sm font-medium text-[#3B4953] mb-1.5"
                      >
                        System Details or Water Issues *
                      </label>
                      <textarea
                        id="contact-details"
                        name="details"
                        rows={4}
                        value={formData.details}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.details)}
                        aria-describedby={errors.details ? 'error-details' : undefined}
                        placeholder="Describe symptoms (e.g., hard water scale, low pressure, valve running to drain), approximate system age, or installation requirements..."
                        className={`w-full px-3.5 py-2.5 text-sm rounded-lg border bg-white text-[#3B4953] placeholder:text-[#51626D]/60 focus:outline-none focus:ring-2 focus:ring-[#5A7863] ${
                          errors.details ? 'border-red-700' : 'border-[#3B4953]/25'
                        }`}
                      />
                      {errors.details && (
                        <p
                          id="error-details"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-800"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.details}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <p className="text-xs text-[#51626D]">
                        No obligation. Written pricing provided prior to service.
                      </p>
                      <button
                        type="submit"
                        className="px-6 py-3 text-sm font-semibold text-white bg-[#5A7863] hover:bg-[#45604D] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#5A7863]"
                      >
                        Request Service Appointment
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </ScrollReveal>

            {/* Right Sidebar: Direct Operations Info */}
            <ScrollReveal delay={0.08} className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-xl border border-[#3B4953]/12 p-6 sm:p-8 space-y-6">
                <h2 className="font-display text-xl font-bold text-[#3B4953]">
                  Direct Service Dispatch
                </h2>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#5A7863] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#3B4953]">Dispatch &amp; Emergency Line</p>
                      <a
                        href="tel:+18005550194"
                        className="font-mono-tech text-base font-semibold text-[#45604D] hover:underline tabular-nums"
                      >
                        (800) 555-0194
                      </a>
                      <p className="text-xs text-[#51626D] mt-0.5">
                        4-hour priority response for commercial bypass &amp; valve leaks
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="w-5 h-5 text-[#5A7863] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#3B4953]">Engineering &amp; Quotes</p>
                      <a
                        href="mailto:service@watersoftner.com"
                        className="text-[#45604D] font-medium hover:underline"
                      >
                        service@watersoftner.com
                      </a>
                      <p className="text-xs text-[#51626D] mt-0.5">
                        Send water lab reports or mechanical room photos directly
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#5A7863] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#3B4953]">Operating Hours</p>
                      <p className="text-[#51626D]">Monday – Friday: 7:00 AM – 7:00 PM</p>
                      <p className="text-[#51626D]">Saturday: 8:00 AM – 2:00 PM</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#5A7863] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#3B4953]">Regional Warehouse &amp; Lab</p>
                      <p className="text-[#51626D]">
                        4180 Rivergate Parkway, Suite 210
                        <br />
                        Portland, OR 97203
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#F5F9EE] rounded-xl border border-[#3B4953]/12 p-6 sm:p-7">
                <h3 className="font-display text-base font-bold text-[#3B4953] mb-2">
                  Stocked Service Vans
                </h3>
                <p className="text-sm text-[#51626D] leading-relaxed">
                  Our regional fleet carries OEM Clack WS1/WS2, Fleck 5600/5810/9100, and Autotrol
                  piston/seal kits, 10% cross-linked cation resin, quartz underbed gravel, and lead-free
                  bypass manifolds so 94% of repairs complete on the first visit.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
};
