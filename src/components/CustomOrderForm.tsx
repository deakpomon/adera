"use client";

import { useEffect, useState } from "react";
import CustomOrderConfirmation from "./CustomOrderConfirmation";


export default function CustomOrderForm() {
    const [images, setImages] = useState<File[]>([]);
    const [previews, setPreviews] = useState<string[]>([]);
    const [designDetails, setDesignDetails] = useState({
        category: "",
        color: "",
        fabric: "",
        description: "",
    });
    const [orderPreferences, setOrderPreferences] = useState({
        occasion: "",
        neededBy: "",
        additionalNotes: "",
    });
    const [flexibleDate, setFlexibleDate] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [contactInfo, setContactInfo] = useState({
        fullName: "",
        email: "",
        country: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submissionError, setSubmissionError] = useState("");
    const [requestId, setRequestId] = useState<string | null>(null);
    const [referenceId, setReferenceId] = useState<string | null>(null);

    useEffect(() => {
        const urls = images.map((file) => URL.createObjectURL(file));
        setPreviews(urls);

        return () => {
            urls.forEach((url) => URL.revokeObjectURL(url));
        };
    }, [images]);

    function handleImageUpload(
        event: React.ChangeEvent<HTMLInputElement>
    ) {
        const selectedFiles = Array.from(event.target.files ?? []);

        const validFiles = selectedFiles.filter(
            (file) =>
                ["image/jpeg", "image/png", "image/webp"].includes(file.type) &&
                file.size <= 5 * 1024 * 1024
        );

        if (validFiles.length !== selectedFiles.length) {
            alert("Please upload JPG, PNG, or WEBP images under 5MB each.");
        }

        setImages((current) => [...current, ...validFiles].slice(0, 5));
        event.target.value = "";
    }

    function removeImage(index: number) {
        setImages((current) =>
            current.filter((_, imageIndex) => imageIndex !== index)
        );
    }

    function validateForm() {
        const newErrors: Record<string, string> = {};

        // DESIGN DETAILS
        if (!designDetails.category) {
            newErrors.category = "Please select a category.";
        }

        if (!designDetails.description.trim()) {
            newErrors.description = "Please describe your design.";
        }

        // ORDER PREFERENCES
        if (!orderPreferences.neededBy && !flexibleDate) {
            newErrors.neededBy =
                "Please select a delivery date or indicate that you're flexible.";
        }

        if (
            !flexibleDate &&
            orderPreferences.neededBy &&
            orderPreferences.neededBy <
            new Date().toLocaleDateString("en-CA")
        ) {
            newErrors.neededBy = "Please select a future delivery date.";
        }

        // CONTACT INFORMATION
        if (!contactInfo.fullName.trim()) {
            newErrors.fullName = "Please enter your full name.";
        }

        if (!contactInfo.email.trim()) {
            newErrors.email = "Please enter your email address.";
        } else {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(contactInfo.email.trim())) {
                newErrors.email = "Please enter a valid email address.";
            }
        }

        if (!contactInfo.country.trim()) {
            newErrors.country = "Please enter your country.";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    }

    async function handleSubmit() {
        if (isSubmitting || requestId) return;

        setSubmissionError("");

        if (!validateForm()) {
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }

        setIsSubmitting(true);

        try {
            const formData = new FormData();

            // Contact information
            formData.append("fullName", contactInfo.fullName);
            formData.append("email", contactInfo.email);
            formData.append("country", contactInfo.country);

            // Design details
            formData.append("category", designDetails.category);
            formData.append("color", designDetails.color);
            formData.append("fabric", designDetails.fabric);
            formData.append("description", designDetails.description);

            // Order preferences
            formData.append("occasion", orderPreferences.occasion);
            formData.append("neededBy", orderPreferences.neededBy);
            formData.append("flexibleDate", String(flexibleDate));
            formData.append(
                "additionalNotes",
                orderPreferences.additionalNotes
            );

            // Inspiration images
            images.forEach((image) => {
                formData.append("images", image);
            });

            const response = await fetch("/api/custom-requests", {
                method: "POST",
                body: formData,
            });

            const result = await response.json();

            if (!response.ok || !result.success || !result.requestId) {
                throw new Error(
                    result.message || "Unable to submit your request."
                );
            }

            setRequestId(result.requestId);
            setReferenceId(result.referenceId);

        } catch (error) {
            setSubmissionError(
                error instanceof Error
                    ? error.message
                    : "Something went wrong. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    }

    function clearError(field: string) {
        setErrors((current) => {
            if (!current[field]) return current;

            const updated = { ...current };
            delete updated[field];

            return updated;
        });
    }

    if (requestId && referenceId) {
        return (
            <CustomOrderConfirmation
                referenceId={referenceId}
                email={contactInfo.email}
            />
        );
    }

    return (
        <div className="mt-10">
            <p className="text-xs tracking-[0.2em] text-[#8A817B]">
                01 / UPLOAD YOUR INSPIRATION
            </p>

            <p className="mt-4 text-sm leading-7 text-[#665D57]">
                Share up to five inspiration images to help us understand
                your vision. These images will be used as references for
                developing your custom design.
            </p>

            <label className="mt-8 flex cursor-pointer flex-col items-center justify-center border border-dashed border-[#B9AAA1] bg-[#EEE8E1] px-6 py-14 text-center transition hover:bg-[#E8DFD7]">
                <span className="text-3xl font-light text-[#6E1F2A]">
                    +
                </span>

                <span className="mt-3 text-sm tracking-[0.12em]">
                    CHOOSE INSPIRATION IMAGES
                </span>

                <span className="mt-3 text-xs text-[#8A817B]">
                    JPG, PNG, WEBP · Max 5 images · 5MB each
                </span>

                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    multiple
                    onChange={handleImageUpload}
                    disabled={images.length >= 5}
                    className="hidden"
                />
            </label>

            {previews.length > 0 && (
                <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
                    {previews.map((url, index) => (
                        <div key={url} className="relative">
                            {/* Browser-generated preview URL */}
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={url}
                                alt={`Inspiration ${index + 1}`}
                                className="h-40 w-full object-cover"
                            />

                            <button
                                type="button"
                                onClick={() => removeImage(index)}
                                aria-label={`Remove inspiration image ${index + 1}`}
                                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#F7F4EF] text-[#6E1F2A]"
                            >
                                ×
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <p className="mt-6 text-xs text-[#8A817B]">
                {images.length} of 5 images selected
            </p>


            <div className="mt-16 border-t border-[#D8C7BE] pt-10">
                <p className="text-xs tracking-[0.2em] text-[#8A817B]">
                    02 / DESIGN DETAILS
                </p>

                <h3 className="mt-4 text-2xl font-light">
                    Tell Us About Your Vision
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#665D57]">
                    Describe the piece you have in mind. The more details
                    you share, the better we can understand your vision.
                </p>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                    <div>
                        <label
                            htmlFor="category"
                            className="text-xs tracking-[0.15em]"
                        >
                            CATEGORY <span className="text-[#6E1F2A]">*</span>
                        </label>

                        <select
                            id="category"
                            value={designDetails.category}
                            onChange={(e) => {
                                setDesignDetails({
                                    ...designDetails,
                                    category: e.target.value,
                                });

                                if (e.target.value) {
                                    clearError("category");
                                }
                            }}
                            className="mt-3 w-full border-b border-[#B9AAA1] bg-transparent py-3 text-sm outline-none"
                        >
                            <option value="">Select a category</option>
                            <option value="Aso Ebi">Aso Ebi</option>
                            <option value="Agbada & Boubous">Agbada & Boubous</option>
                            <option value="Traditional Attire">Traditional Attire</option>
                            <option value="Gowns & Dresses">Gowns & Dresses</option>
                            <option value="Blouses">Blouses</option>
                            <option value="Other">Other</option>
                        </select>
                        {errors.category && (
                            <p role="alert" className="mt-2 text-xs text-[#6E1F2A]">
                                {errors.category}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="color"
                            className="text-xs tracking-[0.15em]"
                        >
                            PREFERRED COLOR
                        </label>

                        <input
                            id="color"
                            type="text"
                            placeholder="e.g. Burgundy, champagne, emerald"
                            value={designDetails.color}
                            onChange={(e) =>
                                setDesignDetails({
                                    ...designDetails,
                                    color: e.target.value,
                                })
                            }
                            className="mt-3 w-full border-b border-[#B9AAA1] bg-transparent py-3 text-sm outline-none"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label
                            htmlFor="fabric"
                            className="text-xs tracking-[0.15em]"
                        >
                            FABRIC PREFERENCE
                        </label>

                        <input
                            id="fabric"
                            type="text"
                            placeholder="e.g. Satin, lace, chiffon, or unsure"
                            value={designDetails.fabric}
                            onChange={(e) =>
                                setDesignDetails({
                                    ...designDetails,
                                    fabric: e.target.value,
                                })
                            }
                            className="mt-3 w-full border-b border-[#B9AAA1] bg-transparent py-3 text-sm outline-none"
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label
                            htmlFor="description"
                            className="text-xs tracking-[0.15em]"
                        >
                            DESCRIBE YOUR DESIGN <span className="text-[#6E1F2A]">*</span>
                        </label>

                        <textarea
                            id="description"
                            rows={5}
                            placeholder="Tell us about the neckline, silhouette, sleeves, embellishments, or anything else you envision..."
                            value={designDetails.description}
                            onChange={(e) => {
                                setDesignDetails({
                                    ...designDetails,
                                    description: e.target.value,
                                });

                                if (e.target.value.trim()) {
                                    clearError("description");
                                }
                            }}
                            className="mt-3 w-full resize-none border border-[#B9AAA1] bg-transparent p-4 text-sm outline-none"
                        />
                        {errors.description && (
                            <p role="alert" className="mt-2 text-xs text-[#6E1F2A]">
                                {errors.description}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* 03 / ORDER PREFERENCES */}
            <div className="mt-16 border-t border-[#D8C7BE] pt-10">
                <p className="text-xs tracking-[0.2em] text-[#8A817B]">
                    03 / ORDER PREFERENCES
                </p>

                <h3 className="mt-4 text-2xl font-light">
                    The Finishing Details
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#665D57]">
                    Share a few more details to help us understand your
                    timeline and bring your vision together.
                </p>

                <div className="mt-8 grid gap-6 md:grid-cols-2">

                    {/* OCCASION */}
                    <div>
                        <label
                            htmlFor="occasion"
                            className="text-xs tracking-[0.15em]"
                        >
                            OCCASION
                        </label>

                        <select
                            id="occasion"
                            value={orderPreferences.occasion}
                            onChange={(e) =>
                                setOrderPreferences({
                                    ...orderPreferences,
                                    occasion: e.target.value,
                                })
                            }
                            className="mt-3 w-full border-b border-[#B9AAA1] bg-transparent py-3 text-sm outline-none"
                        >
                            <option value="">Select an occasion</option>
                            <option value="Wedding Guest">Wedding Guest</option>
                            <option value="Traditional Wedding">Traditional Wedding</option>
                            <option value="Bridal">Bridal</option>
                            <option value="Birthday">Birthday</option>
                            <option value="Special Event">Special Event</option>
                            <option value="Everyday Wear">Everyday Wear</option>
                            <option value="Prom">Prom</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    {/* NEEDED BY */}
                    <div>
                        <label
                            htmlFor="neededBy"
                            className="text-xs tracking-[0.15em]"
                        >
                            NEEDED BY <span className="text-[#6E1F2A]">*</span>
                        </label>

                        <input
                            id="neededBy"
                            type="date"
                            disabled={flexibleDate}
                            min={new Date().toLocaleDateString("en-CA")}
                            value={orderPreferences.neededBy}
                            onChange={(e) => {
                                setOrderPreferences({
                                    ...orderPreferences,
                                    neededBy: e.target.value,
                                });

                                const today = new Date().toLocaleDateString("en-CA");

                                if (e.target.value && e.target.value >= today) {
                                    clearError("neededBy");
                                }
                            }}
                            className="mt-3 w-full border-b border-[#B9AAA1] bg-transparent py-3 text-sm outline-none"
                        />
                        <label className="mt-4 flex items-center gap-3 text-sm text-[#665D57]">
                            <input
                                type="checkbox"
                                checked={flexibleDate}
                                onChange={(e) => {
                                    setFlexibleDate(e.target.checked);
                                    if (e.target.checked) {
                                        setOrderPreferences((current) => ({
                                            ...current,
                                            neededBy: "",
                                        }));
                                        clearError("neededBy");
                                    }
                                }}
                                className="accent-[#6E1F2A]"
                            />
                            I'm flexible with my delivery date.
                        </label>
                        {errors.neededBy && (
                            <p role="alert" className="mt-2 text-xs text-[#6E1F2A]">
                                {errors.neededBy}
                            </p>
                        )}
                    </div>

                    {/* ADDITIONAL NOTES */}
                    <div className="md:col-span-2">
                        <label
                            htmlFor="additionalNotes"
                            className="text-xs tracking-[0.15em]"
                        >
                            ADDITIONAL NOTES
                        </label>

                        <textarea
                            id="additionalNotes"
                            rows={4}
                            placeholder="Anything else you'd like us to know?"
                            value={orderPreferences.additionalNotes}
                            onChange={(e) =>
                                setOrderPreferences({
                                    ...orderPreferences,
                                    additionalNotes: e.target.value,
                                })
                            }
                            className="mt-3 w-full resize-none border border-[#B9AAA1] bg-transparent p-4 text-sm outline-none"
                        />
                    </div>
                </div>

                <p className="mt-6 text-xs leading-6 text-[#8A817B]">
                    Please note that your preferred date is not guaranteed.
                    Production timelines and availability will be confirmed
                    after your request has been reviewed.
                </p>
            </div>

            {/* CONTACT DETAILS */}
            <div className="mt-16 border-t border-[#D8C7BE] pt-10">
                <p className="text-xs tracking-[0.2em] text-[#8A817B]">
                    04 / YOUR INFORMATION
                </p>

                <h3 className="mt-4 text-2xl font-light">
                    How to Contact You
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#665D57]">
                    Tell us how to reach you regarding your custom
                    design request and personalized quote.
                </p>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                    <div>
                        <label
                            htmlFor="fullName"
                            className="text-xs tracking-[0.15em]"
                        >
                            FULL NAME *
                        </label>

                        <input
                            id="fullName"
                            type="text"
                            autoComplete="name"
                            value={contactInfo.fullName}
                            onChange={(e) => {
                                setContactInfo({
                                    ...contactInfo,
                                    fullName: e.target.value,
                                });

                                if (e.target.value.trim()) {
                                    clearError("fullName");
                                }
                            }}
                            className="mt-3 w-full border-b border-[#B9AAA1] bg-transparent py-3 text-sm outline-none"
                        />
                        {errors.fullName && (
                            <p role="alert" className="mt-2 text-xs text-[#6E1F2A]">
                                {errors.fullName}
                            </p>
                        )}
                    </div>

                    <div>
                        <label
                            htmlFor="email"
                            className="text-xs tracking-[0.15em]"
                        >
                            EMAIL ADDRESS *
                        </label>

                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            value={contactInfo.email}
                            onChange={(e) => {
                                setContactInfo({
                                    ...contactInfo,
                                    email: e.target.value,
                                });

                                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                                if (emailPattern.test(e.target.value.trim())) {
                                    clearError("email");
                                }
                            }}
                            className="mt-3 w-full border-b border-[#B9AAA1] bg-transparent py-3 text-sm outline-none"
                        />
                        {errors.email && (
                            <p role="alert" className="mt-2 text-xs text-[#6E1F2A]">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <div className="md:col-span-2">
                        <label
                            htmlFor="country"
                            className="text-xs tracking-[0.15em]"
                        >
                            COUNTRY *
                        </label>

                        <input
                            id="country"
                            type="text"
                            autoComplete="country-name"
                            placeholder="Where will your order be delivered?"
                            value={contactInfo.country}
                            onChange={(e) => {
                                setContactInfo({
                                    ...contactInfo,
                                    country: e.target.value,
                                });

                                if (e.target.value.trim()) {
                                    clearError("country");
                                }
                            }}
                            className="mt-3 w-full border-b border-[#B9AAA1] bg-transparent py-3 text-sm outline-none"
                        />
                        {errors.country && (
                            <p role="alert" className="mt-2 text-xs text-[#6E1F2A]">
                                {errors.country}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* 04 / REVIEW YOUR REQUEST */}
            <div className="mt-16 border-t border-[#D8C7BE] pt-10">
                <p className="text-xs tracking-[0.2em] text-[#8A817B]">
                    05 / REVIEW YOUR REQUEST
                </p>

                <h3 className="mt-4 text-2xl font-light">
                    Review
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#665D57]">
                    Take a moment to review your custom design details
                    before requesting a personalized quote.
                </p>

                <div className="mt-10 space-y-8 border-y border-[#D8C7BE] py-8">
                    <div>
                        <p className="text-xs tracking-[0.15em] text-[#8A817B]">
                            CONTACT INFORMATION
                        </p>

                        <div className="mt-4 grid gap-4 text-sm md:grid-cols-2">
                            <p>
                                <span className="text-[#8A817B]">Name: </span>
                                {contactInfo.fullName || "Not provided"}
                            </p>

                            <p>
                                <span className="text-[#8A817B]">Email: </span>
                                {contactInfo.email || "Not provided"}
                            </p>

                            <p>
                                <span className="text-[#8A817B]">Country: </span>
                                {contactInfo.country || "Not provided"}
                            </p>
                        </div>
                    </div>

                    {/* INSPIRATION */}
                    <div>
                        <p className="text-xs tracking-[0.15em] text-[#8A817B]">
                            INSPIRATION IMAGES
                        </p>
                        <p className="mt-2 text-sm">
                            {images.length} image(s) selected
                        </p>
                    </div>

                    {/* DESIGN DETAILS */}
                    <div>
                        <p className="text-xs tracking-[0.15em] text-[#8A817B]">
                            DESIGN DETAILS
                        </p>

                        <div className="mt-4 grid gap-4 text-sm md:grid-cols-2">
                            <p>
                                <span className="text-[#8A817B]">Category: </span>
                                {designDetails.category || "Not specified"}
                            </p>

                            <p>
                                <span className="text-[#8A817B]">Color: </span>
                                {designDetails.color || "Not specified"}
                            </p>

                            <p>
                                <span className="text-[#8A817B]">Fabric: </span>
                                {designDetails.fabric || "Not specified"}
                            </p>

                            <p className="md:col-span-2">
                                <span className="text-[#8A817B]">Description: </span>
                                {designDetails.description || "Not specified"}
                            </p>
                        </div>
                    </div>

                    {/* ORDER PREFERENCES */}
                    <div>
                        <p className="text-xs tracking-[0.15em] text-[#8A817B]">
                            ORDER PREFERENCES
                        </p>

                        <div className="mt-4 grid gap-4 text-sm md:grid-cols-2">
                            <p>
                                <span className="text-[#8A817B]">Occasion: </span>
                                {orderPreferences.occasion || "Not specified"}
                            </p>

                            <p>
                                <span className="text-[#8A817B]">Needed by: </span>
                                {flexibleDate
                                    ? "Flexible"
                                    : orderPreferences.neededBy || "Not specified"}
                            </p>

                            <p className="md:col-span-2">
                                <span className="text-[#8A817B]">Additional notes: </span>
                                {orderPreferences.additionalNotes || "None"}
                            </p>
                        </div>
                    </div>
                </div>

                <p className="mt-8 text-xs leading-6 text-[#8A817B]">
                    Submitting a custom request does not place an order
                    or guarantee production. Pricing, design feasibility,
                    and timelines will be confirmed after review.
                </p>

                <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isSubmitting || requestId !== null}
                    className="mt-8 w-full bg-[#6E1F2A] px-8 py-4 text-xs tracking-[0.2em] text-[#F7F4EF] transition hover:bg-[#541720] md:w-auto disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {requestId
                        ? "REQUEST SUBMITTED"
                        : isSubmitting
                            ? "SUBMITTING REQUEST..."
                            : "SUBMIT CUSTOM REQUEST"}
                </button>
                {submissionError && (
                    <p role="alert" className="mt-4 text-sm text-[#6E1F2A]">
                        {submissionError}
                    </p>
                )}

                {requestId && (
                    <p role="status" className="mt-4 text-sm text-[#6E1F2A]">
                        Your request has been received.
                        Reference: {requestId}
                    </p>
                )}
            </div>

        </div>
    );
}
