"use client";

import React, { useContext, useEffect, useMemo, useRef, useState } from "react";
import countryData from "@/app/data/country-info.json";
import Input from "./Common/Input";
import TextArea from "./Common/TextArea";
import { HiArrowRight } from "react-icons/hi";
import SearchDrop from "./Common/SearchDrop";
import { ContactUsSectionInfo } from "../Constant/CotactUsInfo";
import { AiMlServicesDataArray } from "../Constant/Services/Ai-Ml-Services";
import { useSearchParams } from "next/navigation";
import { formateAndVerifyPhoneNumber, isValidEmail, verifyPhoneNumberLength } from "../Helper/Helper";
import { countryObject } from "../interface/interface";
import { HirePageArray } from "../Constant/HirePagesArray";
import { DataEngineeringServiceArray } from "../Constant/Services/DataEngineeringService";
import { DigitalMarketingServices } from "../Constant/Services/DigitalMarketingServices";
import { NotificationContext, NotificationContextApiProps } from "../Context/Notification/NotificationContextApi";
type FormDataType = {
  name: string;
  email: string;
  phone_number: string;
  your_message: string;
  service?: string; // ✅ optional
  country_info?: countryObject;
};

const BASE_URL = process.env.NEXT_PUBLIC_ORBIT_CONTACT_FORM_BASE_URL;
const ORBIT_API_KEY = process.env.NEXT_PUBLIC_ORBIT_API_KEY;
const ORBIT_API_SECRETE = process.env.NEXT_PUBLIC_ORBIT_API_SECRETE;
const ORBIT_SAY_HI_FORM_ID = process.env.NEXT_PUBLIC_ORBIT_SAY_HI_FORM_ID;
const ORBIT_GET_QUOTE_FORM_ID = process.env.NEXT_PUBLIC_ORBIT_GET_QUOTE_FORM_ID;

const NEXT_STEPS = [
  { title: "We read your brief", text: "Someone from the team reviews what you sent — no bots, no templates." },
  { title: "A short discovery call", text: "We dig into goals, constraints and timelines to see where we fit." },
  { title: "A clear plan", text: "You get a scoped proposal with next steps, so you can decide with confidence." },
];

function ThinkArqContactForm() {
  const { handelNotification } = useContext(NotificationContext) as NotificationContextApiProps;
  const searchParams = useSearchParams();
  const [formType, setFormType] = React.useState<"contact" | "quote">("contact");
  const [showError, setShowError] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone_number: "",
    service: "",
    your_message: "",
  });
  const [dropDownSelectedValue, setDropDownSelectedValue] = useState<string | number>("");
  const [countryOptionsDataArray, setCountryOptionsDataArray] = useState<Array<countryObject>>([]);
  const CountryDataRef = useRef(false);

  const ServicesArrayOptions = useMemo(() => {
    return [...DataEngineeringServiceArray, ...DigitalMarketingServices, ...HirePageArray, ...AiMlServicesDataArray];
  }, [DataEngineeringServiceArray, DigitalMarketingServices, HirePageArray, AiMlServicesDataArray]);

  const handleInputChange = (key: string, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleClickOnInquiryFormId = (data: string | object) => {
    if (typeof data === "string") {
      setFormData((prev) => ({ ...prev, service: data }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const is_verified = verifyPhoneNumberLength(
      formData.phone_number?.trim(),
      dropDownSelectedValue ? JSON.parse(dropDownSelectedValue as string)?.country_code : "IN"
    );

    if (
      !isValidEmail(formData?.email) ||
      formData?.name == "" ||
      formData?.phone_number == "" ||
      formData?.your_message == "" ||
      !is_verified
    ) {
      setShowError(true);
      return;
    } else {
      setLoading(true);

      const requestData: FormDataType = {
        name: formData.name,
        email: formData.email,
        phone_number: formData.phone_number,
        your_message: formData.your_message,
      };

      if (dropDownSelectedValue !== "") {
        requestData.country_info = JSON.parse(dropDownSelectedValue as string);
      }

      if (formType == "quote") requestData.service = formData.service;

      try {
        const response = await fetch(
          `${BASE_URL}?api_key=${ORBIT_API_KEY}&api_secret=${ORBIT_API_SECRETE}&form_id=${
            formType == "quote" ? ORBIT_GET_QUOTE_FORM_ID : ORBIT_SAY_HI_FORM_ID
          }`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(requestData),
          }
        );

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        if (data?.success) {
          window.location.href = "/thank-you?source=contact";
        } else {
          handelNotification(
            { success: data?.success || false, message: "Unable To Submit Your Response Right Now" },
            "center"
          );
        }
        setLoading(false);
      } catch (error) {
        setLoading(false);
        handelNotification({ success: false, message: "Some Thing Went Wrong" }, "center");
      }
    }
  };

  const fetchAndFilterUserCountry = async () => {
    try {
      // Step 1: Get user country info from ipapi
      const response = await fetch("https://api.ipinfo.io/lite/me?token=13cd1dabec5b5b");
      if (!response.ok) throw new Error("Failed to fetch IP info");

      const data = await response.json();
      const countryCode = data?.country_code?.toUpperCase() || "IN";

      // Step 2: Filter from local data.json
      const matchedCountry =
        countryData.find((country) => country.country_code.toUpperCase() === countryCode) ||
        countryData.find((c) => c.country_code.toUpperCase() === "IN");

      // Step 3: Return both all countries and filtered one
      return {
        success: true,
        countryOptionsData: countryData,
        filteredCountry: matchedCountry,
      };
    } catch (error) {
      if (process.env.NODE_ENV === "development") {
        console.error("Error fetching country:", error);
      }
      const fallback = countryData.find((c) => c.country_code.toUpperCase() === "IN");
      return {
        success: true,
        countryOptionsData: countryData,
        filteredCountry: fallback,
      };
    }
  };

  useEffect(() => {
    const loadCountryData = async () => {
      if (CountryDataRef.current) return;
      CountryDataRef.current = true;

      if (countryOptionsDataArray.length === 0) {
        const response = await fetchAndFilterUserCountry();
        if (response?.success) {
          setCountryOptionsDataArray(response.countryOptionsData);
          setDropDownSelectedValue(JSON.stringify(response.filteredCountry));
        }
      }
    };
    loadCountryData();
  }, [countryOptionsDataArray]);
  useEffect(() => {
    const serviceId = searchParams.get("service-id");
    if (serviceId) {
      setFormType("quote");
      const data = ServicesArrayOptions.find((item) => item.id === serviceId);
      if (data) setFormData((previousData) => ({ ...previousData, service: data.text }));
    }
  }, [searchParams]);

  return (
    <div className="w-full h-full" id="contact-us">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
        <div className="lg:col-span-7">
          <h2 className="font-space-grotesk font-bold tracking-[-0.04em] leading-[0.95] text-[clamp(2.5rem,6vw,5rem)] text-[#191A23]">
            Got a project in mind?{" "}
            <span className="relative inline-block isolate">
              Let’s talk.
              <span
                className="absolute left-0 right-0 bottom-[0.08em] -z-10 h-[0.32em] bg-[#B9FF66] rounded-sm"
                aria-hidden="true"
              />
            </span>
          </h2>
        </div>
        <div className="lg:col-span-5 flex flex-col gap-6">
          <p className="font-space-grotesk text-base md:text-lg leading-relaxed text-[#191A23]/65">
            Tell us what you’re building — AI, data, a new product or growth marketing — and we’ll get back to you
            with next steps.
          </p>
          {ContactUsSectionInfo.map((info) => (
            <a
              key={info.id}
              href={info.link}
              className="group w-fit inline-flex items-center gap-3 font-space-grotesk text-base md:text-lg font-semibold text-[#191A23]">
              <span className="text-xs font-medium uppercase tracking-[0.18em] text-[#191A23]/45">{info.label}</span>
              <span className="border-b-2 border-[#B9FF66] transition-colors duration-200 group-hover:border-[#191A23]">
                {info.value}
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="w-full pt-12 md:pt-16">
        <div className="grid lg:grid-cols-12 gap-3 md:gap-4">
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-8 rounded-[28px] md:rounded-[40px] bg-[#F3F3F3] p-6 sm:p-10 md:p-14">
            <div className="w-full">
              {/* Form type */}
              <div
                role="radiogroup"
                aria-label="What do you need?"
                className="relative mb-10 grid w-full max-w-sm grid-cols-2 rounded-full bg-white p-1.5">
                <span
                  className="absolute inset-y-1.5 left-1.5 w-[calc(50%-6px)] rounded-full bg-[#191A23] transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)]"
                  style={{ transform: formType === "quote" ? "translateX(100%)" : "none" }}
                  aria-hidden="true"
                />
                {(
                  [
                    { id: "contact", label: "Say Hi" },
                    { id: "quote", label: "Get a Quote" },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    role="radio"
                    aria-checked={formType === opt.id}
                    onClick={() => setFormType(opt.id)}
                    className={`relative z-10 rounded-full py-3 font-space-grotesk text-base font-semibold transition-colors duration-200 cursor-pointer ${
                      formType === opt.id ? "text-white" : "text-[#191A23]/60 hover:text-[#191A23]"
                    }`}>
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Inputs */}
              <div className="w-full grid grid-cols-1 gap-8 transition-all">
                <Input
                  label="Name"
                  placeHolder="Name"
                  className="border border-black/30 text-black rounded-lg bg-white"
                  type="text"
                  isRequiredField={true}
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  showError={showError}
                  errorMessage={showError && formData?.name == "" ? "this is an required field" : ""}
                  disabled={loading}
                />

                <Input
                  label="Email"
                  placeHolder="Email"
                  className="border border-black/30 text-black rounded-lg bg-white"
                  type="email"
                  isRequiredField={true}
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  showError={showError}
                  errorMessage={
                    showError
                      ? formData?.email.trim() === ""
                        ? "This field is required."
                        : !isValidEmail(formData?.email)
                        ? "Please enter a valid email address."
                        : ""
                      : ""
                  }
                  disabled={loading}
                />

                <Input
                  type="number"
                  className="border border-black/30 text-black rounded-lg rounded-l-none bg-white"
                  label="Phone Number"
                  placeHolder="Phone Number"
                  isRequiredField={true}
                  value={formateAndVerifyPhoneNumber(
                    formData?.phone_number,
                    dropDownSelectedValue ? JSON.parse(dropDownSelectedValue as string)?.country_code : "IN"
                  )}
                  onChange={(e) => handleInputChange("phone_number", e.target.value)}
                  showError={showError && formData.phone_number?.trim() == ""}
                  countryDropDownPosition="bottom"
                  dropDownSelectedValue={
                    dropDownSelectedValue ? JSON.parse(dropDownSelectedValue as string)?.country_number_code : "+91"
                  }
                  setDropDownSelectedValue={setDropDownSelectedValue}
                  errorMessage={
                    showError
                      ? formData?.phone_number?.trim() === ""
                        ? "This field is required."
                        : ""
                      : !verifyPhoneNumberLength(
                          formData.phone_number?.trim(),
                          dropDownSelectedValue ? JSON.parse(dropDownSelectedValue as string)?.country_code : "IN"
                        )
                      ? "Please Enter valid Phone No"
                      : ""
                  }
                  countryOptionsData={countryOptionsDataArray}
                  disabled={loading}
                />

                {formType === "quote" && (
                  <div className="w-full grid grid-cols-1 gap-8">
                    <SearchDrop
                      searchKey=""
                      selectedValue={formData?.service}
                      position="bottom"
                      emptyDataMessage="No services found"
                      options={ServicesArrayOptions?.map((item) => item?.text)}
                      label="Select Service"
                      isRequiredField
                      onSelectValBtn={handleClickOnInquiryFormId}
                      showError={showError}
                      errorMessage={showError && formData?.service == "" ? "this is an required field" : ""}
                      disabled={loading}
                    />
                  </div>
                )}

                <TextArea
                  label="Your Message"
                  placeHolder="Your Message"
                  isRequiredField={true}
                  value={formData.your_message}
                  onChange={(e) => handleInputChange("your_message", e.target.value)}
                  showError={showError}
                  errorMessage={showError && formData?.your_message == "" ? "this is an required field" : ""}
                  disabled={loading}
                />

                <button
                  type="submit"
                  className="home-btn home-press w-fit font-space-grotesk inline-flex items-center gap-3 rounded-full bg-[#191A23] pl-7 pr-2 py-2 text-base md:text-lg font-semibold text-white cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
                  disabled={loading}>
                  {loading ? "Sending…" : "Send message"}
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-[#B9FF66] text-[#191A23]">
                    <HiArrowRight className="home-btn-arrow w-5 h-5" aria-hidden="true" />
                  </span>
                </button>
              </div>
            </div>
          </form>

          {/* What happens next */}
          <aside className="lg:col-span-4 relative isolate overflow-hidden rounded-[28px] md:rounded-[40px] bg-[#0E0F15] p-7 sm:p-10 text-white flex flex-col">
            <div className="home-hero-grid absolute inset-0 -z-10" aria-hidden="true" />
            <div
              className="absolute -z-10 -bottom-32 -right-32 w-80 h-80 rounded-full bg-[#B9FF66]/15 blur-3xl"
              aria-hidden="true"
            />
            <p className="font-space-grotesk text-2xl md:text-3xl font-bold tracking-[-0.03em]">What happens next</p>
            <ol className="mt-8 flex flex-col">
              {NEXT_STEPS.map((step, i) => (
                <li key={step.title} className="grid grid-cols-[2.5rem_1fr] gap-3 border-t border-white/10 py-5">
                  <span className="font-space-grotesk text-sm font-semibold tabular-nums text-[#B9FF66]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-space-grotesk text-base font-semibold">{step.title}</p>
                    <p className="mt-1 font-space-grotesk text-sm leading-relaxed text-white/55">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-auto pt-8 border-t border-white/10">
              <p className="font-space-grotesk text-xs font-medium uppercase tracking-[0.16em] text-white/40">
                Prefer email?
              </p>
              {ContactUsSectionInfo.map((info) => (
                <a
                  key={info.id}
                  href={info.link}
                  className="mt-2 block w-fit break-all font-space-grotesk text-base font-semibold border-b border-[#B9FF66] transition-colors duration-150 hover:text-[#B9FF66]">
                  {info.value}
                </a>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default ThinkArqContactForm;
