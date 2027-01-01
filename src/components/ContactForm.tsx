"use client";

import Image from "next/image";
import React from "react";

const ContactForm = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <div className="mt-10 md:mt-16 lg:mx-0">
      <div className="relative bg-gray px-8 lg:px-0 lg:pl-[100px] pt-10 md:pt-[60px] pb-10 md:pb-20 rounded-[45px] lg:grid grid-cols-2">
        <div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <fieldset className="mb-4">
              <legend className="sr-only">Choose a contact request type</legend>
              <div className="inline-flex items-center">
                <label
                  className="relative flex items-center cursor-pointer"
                  htmlFor="hi"
                >
                  <input
                    name="option"
                    type="radio"
                    value="hi"
                    className="peer h-5 w-5 cursor-pointer appearance-none bg-white rounded-full border border-slate-600 checked:border-slate-800 transition-all"
                    defaultChecked
                    id="hi"
                  />
                  <span className="absolute bg-green w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"></span>
                </label>
                <label className="ml-2 cursor-pointer text-sm" htmlFor="hi">
                  Say Hi
                </label>
              </div>
              <div className="inline-flex items-center ml-4">
                <label
                  className="relative flex items-center cursor-pointer"
                  htmlFor="quote"
                >
                  <input
                    name="option"
                    type="radio"
                    value="quote"
                    className="peer h-5 w-5 cursor-pointer appearance-none bg-white rounded-full border border-slate-600 checked:border-slate-800 transition-all"
                    id="quote"
                  />
                  <span className="absolute bg-green w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"></span>
                </label>
                <label className="ml-2 cursor-pointer text-sm" htmlFor="quote">
                  Get a Quote
                </label>
              </div>
            </fieldset>

            <div className="flex flex-col">
              <label className="text-base" htmlFor="contact-name">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Name"
                className="rounded-[14px] px-5 md:px-7 py-3 md:py-4 outline outline-1 mt-2"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-base" htmlFor="contact-email">
                Email*
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Email"
                required
                className="rounded-[14px] px-5 md:px-7 py-3 md:py-4 outline outline-1 mt-2"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-base" htmlFor="contact-message">
                Message*
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Message"
                required
                className="rounded-[14px] px-5 md:px-7 py-3 md:py-4 outline outline-1 mt-2"
              />
            </div>

            <button
              type="submit"
              className="hidden lg:block bg-dark mt-4 px-9 py-4 md:py-5 rounded-[14px] text-white"
            >
              Send Message
            </button>
            <button
              type="submit"
              className="block lg:hidden w-full bg-dark mt-4 px-9 py-5 rounded-[14px] text-white"
            >
              Send Message
            </button>
          </form>
        </div>

        <div className="hidden lg:block relative w-full h-full overflow-hidden">
          <Image
            src="/contact.png"
            alt=""
            width={360}
            height={648}
            className="absolute top-0 h-full w-full -bottom-2 -right-[46.9%] overflow-hidden"
          />
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
