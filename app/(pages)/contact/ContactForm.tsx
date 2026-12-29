"use client";

import React, { useRef, useState } from "react";
import { toast } from "sonner";
import { play } from "tonette";

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const lastInvalidAt = useRef(0);

  const handleInvalid = () => {
    const now = performance.now();
    if (now - lastInvalidAt.current < 200) return;
    lastInvalidAt.current = now;
    play("error");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    play("send");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData);

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/kusumasaketh92@gmail.com",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            subject: data.subject,
            message: data.message,
            _captcha: "false",
          }),
        },
      );

      if (response.ok) {
        play("success");
        toast.success("Message sent successfully!");
        (e.target as HTMLFormElement).reset();
      } else {
        play("failure");
        toast.error("Failed to send message. Please try again later.");
      }
    } catch {
      play("failure");
      toast.error("An error occurred while sending the message.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mt-8 max-w-xl mb-3">
      <form
        onSubmit={handleSubmit}
        onInvalidCapture={handleInvalid}
        className="flex flex-col gap-6 text-secondary dark:text-neutral-200"
      >
        <div className="flex flex-col gap-2">
          <label
            htmlFor="name"
            className="text-sm font-medium text-primary dark:text-neutral-200"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            data-sound="type"
            className="px-4 py-2 bg-transparent border border-input rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-ring/50 focus:border-ring text-base sm:text-sm text-primary dark:text-neutral-200"
            placeholder="John Doe"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="email"
            className="text-sm font-medium text-primary dark:text-neutral-200"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            data-sound="type"
            className="px-4 py-2 bg-transparent border border-input rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-ring/50 focus:border-ring text-base sm:text-sm text-primary dark:text-neutral-200"
            placeholder="john@example.com"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="subject"
            className="text-sm font-medium text-primary dark:text-neutral-200"
          >
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            required
            data-sound="type"
            className="px-4 py-2 bg-transparent border border-input rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-ring/50 focus:border-ring text-base sm:text-sm text-primary dark:text-neutral-200"
            placeholder="How can I help you?"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="message"
            className="text-sm font-medium text-primary dark:text-neutral-200"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            data-sound="type"
            className="px-4 py-2 bg-transparent border border-input rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-ring/50 focus:border-ring text-base sm:text-sm resize-none text-primary dark:text-neutral-200"
            placeholder="Write your message here..."
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          data-sound="none"
          data-plays="send success failure error"
          className="mt-2 px-4 py-2 bg-neutral-900 dark:bg-white text-white dark:text-black rounded-md text-sm font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed w-fit"
        >
          {isSubmitting ? "Sending…" : "Send Message"}
        </button>
      </form>
    </div>
  );
}
