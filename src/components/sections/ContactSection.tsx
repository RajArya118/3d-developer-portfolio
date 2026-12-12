import { motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { PROFILE_CONFIG } from '../../config/portfolio';
import { SectionHeader } from '../common/SectionHeader';

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection() {
  const [submitState, setSubmitState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState<string>('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    mode: 'onTouched',
  });

  const onSubmit = async (data: ContactFormValues) => {
    setSubmitState('loading');
    setFeedbackMessage('');

    try {
      const response = await fetch(PROFILE_CONFIG.contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        message?: string;
        error?: string;
      };

      if (!response.ok) {
        throw new Error(
          payload.error ||
            'Unable to send message right now. Please try again or reach out via configured email.'
        );
      }

      setSubmitState('success');
      setFeedbackMessage(
        payload.message || 'Thank you! Your message has been sent successfully.'
      );
      reset();
    } catch (err) {
      setSubmitState('error');
      setFeedbackMessage(
        err instanceof Error
          ? err.message
          : 'An unexpected error occurred while sending your message.'
      );
    }
  };

  return (
    <section id="contact" className="relative z-10 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's"
          highlight="Connect"
          description="Have a project idea, collaboration, or developer opportunity? Send a message directly through the secure contact form."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Configurable Social & Contact Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white">
                Direct Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Connect with {PROFILE_CONFIG.name} across developer platforms or via direct email.
              </p>

              <div className="mt-6 space-y-3">
                {/* GitHub */}
                {PROFILE_CONFIG.social.github ? (
                  <a
                    href={PROFILE_CONFIG.social.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:border-[#ff6b2b]/50 hover:bg-[#ff6b2b]/10"
                  >
                    <div className="flex items-center gap-3">
                      <Github className="h-5 w-5 text-[#ff6b2b]" />
                      <div>
                        <div className="text-sm font-semibold text-white">GitHub</div>
                        <div className="text-xs text-slate-400">View repositories &amp; code</div>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#ff8f59]">Open &rarr;</span>
                  </a>
                ) : (
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <div className="flex items-center gap-3">
                      <Github className="h-5 w-5 text-slate-500" />
                      <div>
                        <div className="text-sm font-semibold text-slate-300">GitHub</div>
                        <div className="text-xs text-slate-500">
                          Configurable via VITE_GITHUB_URL
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* LinkedIn */}
                {PROFILE_CONFIG.social.linkedin ? (
                  <a
                    href={PROFILE_CONFIG.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:border-[#ff6b2b]/50 hover:bg-[#ff6b2b]/10"
                  >
                    <div className="flex items-center gap-3">
                      <Linkedin className="h-5 w-5 text-[#ff6b2b]" />
                      <div>
                        <div className="text-sm font-semibold text-white">LinkedIn</div>
                        <div className="text-xs text-slate-400">Professional profile</div>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#ff8f59]">Open &rarr;</span>
                  </a>
                ) : (
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <div className="flex items-center gap-3">
                      <Linkedin className="h-5 w-5 text-slate-500" />
                      <div>
                        <div className="text-sm font-semibold text-slate-300">LinkedIn</div>
                        <div className="text-xs text-slate-500">
                          Configurable via VITE_LINKEDIN_URL
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Email */}
                {PROFILE_CONFIG.social.email ? (
                  <a
                    href={`mailto:${PROFILE_CONFIG.social.email}`}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:border-[#ff6b2b]/50 hover:bg-[#ff6b2b]/10"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-[#ff6b2b]" />
                      <div>
                        <div className="text-sm font-semibold text-white">Email</div>
                        <div className="text-xs text-slate-400">{PROFILE_CONFIG.social.email}</div>
                      </div>
                    </div>
                    <span className="font-mono text-xs text-[#ff8f59]">Mail &rarr;</span>
                  </a>
                ) : (
                  <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.02] p-4">
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-slate-500" />
                      <div>
                        <div className="text-sm font-semibold text-slate-300">Email</div>
                        <div className="text-xs text-slate-500">
                          Configurable via VITE_CONTACT_EMAIL
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right: Secure Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="glass-card rounded-3xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your name"
                    {...register('name', {
                      required: 'Please enter your name.',
                      minLength: { value: 2, message: 'Name must be at least 2 characters.' },
                    })}
                    className="w-full rounded-xl border border-white/10 bg-[#0b0b12] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#ff6b2b]"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    {...register('email', {
                      required: 'Please enter your email address.',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Please enter a valid email address.',
                      },
                    })}
                    className="w-full rounded-xl border border-white/10 bg-[#0b0b12] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#ff6b2b]"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Project inquiry or collaboration"
                  {...register('subject', {
                    required: 'Please enter a subject.',
                    minLength: { value: 3, message: 'Subject must be at least 3 characters.' },
                  })}
                  className="w-full rounded-xl border border-white/10 bg-[#0b0b12] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#ff6b2b]"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject.message}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  {...register('message', {
                    required: 'Please enter a message.',
                    minLength: { value: 10, message: 'Message must be at least 10 characters.' },
                  })}
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#0b0b12] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-[#ff6b2b]"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message.message}</p>
                )}
              </div>

              {submitState === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-center gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-sm text-emerald-300"
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span>{feedbackMessage}</span>
                </div>
              )}

              {submitState === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-center gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-sm text-rose-300"
                >
                  <AlertCircle className="h-5 w-5 shrink-0" />
                  <span>{feedbackMessage}</span>
                </div>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={submitState === 'loading'}
                  className="btn-primary w-full sm:w-auto disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitState === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
