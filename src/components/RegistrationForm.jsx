import { useState } from "react";
import { supabase } from "../lib/supabase";
import paymentQR from "../assets/payment.jpeg";

const eventOptions = [
    "Pen to Podium",
    "Picture to Poster",
    "DesignX",
    "Code Repair",
    "Fun Activities",
];

const initialForm = {
    name: "",
    rollNumber: "",
    college: "",
    department: "",
    mobile: "",
    transactionId: "",
    selectedEvents: [],
    paymentProof: null,
    declaration: false,
};

export default function RegistrationForm() {
    const [form, setForm] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [submitError, setSubmitError] = useState("");
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;

        if (type === "file") {
            const file = files[0];
            if (file) {
                if (!["image/jpeg", "image/png"].includes(file.type)) {
                    setErrors((prev) => ({
                        ...prev,
                        paymentProof: "Only JPG/PNG files are allowed.",
                    }));
                    return;
                }
                if (file.size > 2 * 1024 * 1024) {
                    setErrors((prev) => ({
                        ...prev,
                        paymentProof: "File must be under 2MB.",
                    }));
                    return;
                }
                setForm((prev) => ({ ...prev, paymentProof: file }));
                setPreview(URL.createObjectURL(file));
                setErrors((prev) => ({ ...prev, paymentProof: "" }));
            }
            return;
        }

        setForm((prev) => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const toggleEvent = (eventName) => {
        setForm((prev) => {
            const current = prev.selectedEvents;
            const updated = current.includes(eventName)
                ? current.filter((e) => e !== eventName)
                : [...current, eventName];
            return { ...prev, selectedEvents: updated };
        });
        setErrors((prev) => ({ ...prev, selectedEvents: "" }));
    };

    const toggleAll = () => {
        setForm((prev) => {
            const allSelected = prev.selectedEvents.length === eventOptions.length;
            return {
                ...prev,
                selectedEvents: allSelected ? [] : [...eventOptions],
            };
        });
        setErrors((prev) => ({ ...prev, selectedEvents: "" }));
    };

    const validate = () => {
        const newErrors = {};
        if (!form.name.trim()) newErrors.name = "Name is required.";
        if (!form.rollNumber.trim())
            newErrors.rollNumber = "Roll number is required.";
        if (!form.college.trim()) newErrors.college = "College name is required.";
        if (!form.department.trim())
            newErrors.department = "Department is required.";
        if (!/^\d{10}$/.test(form.mobile))
            newErrors.mobile = "Enter a valid 10-digit mobile number.";
        if (form.selectedEvents.length === 0)
            newErrors.selectedEvents = "Select at least one event.";
        if (!form.transactionId.trim())
            newErrors.transactionId = "Transaction ID is required.";
        if (!form.paymentProof)
            newErrors.paymentProof = "Payment proof is required.";
        if (!form.declaration)
            newErrors.declaration = "You must accept the declaration.";
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSubmitError("");

        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        setLoading(true);

        try {
            // 1. Upload payment proof to Supabase Storage
            const fileExt = form.paymentProof.name.split(".").pop();
            const fileName = `${Date.now()}_${form.rollNumber}.${fileExt}`;
            const filePath = `payment-proofs/${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from("payment-proofs")
                .upload(filePath, form.paymentProof, {
                    cacheControl: "3600",
                    upsert: false,
                });

            if (uploadError) {
                throw new Error(`Upload failed: ${uploadError.message}`);
            }

            // 2. Get public URL of the uploaded file
            const { data: urlData } = supabase.storage
                .from("payment-proofs")
                .getPublicUrl(filePath);

            const paymentProofUrl = urlData.publicUrl;

            // 3. Insert registration data into Supabase table
            const { error: insertError } = await supabase
                .from("registrations")
                .insert([
                    {
                        name: form.name.trim(),
                        rollNumber: form.rollNumber.trim(),
                        college: form.college.trim(),
                        department: form.department.trim(),
                        mobile: form.mobile.trim(),
                        selectedEvents: form.selectedEvents,
                        transactionId: form.transactionId.trim(),
                        paymentProof: paymentProofUrl,
                    },
                ]);

            if (insertError) {
                throw new Error(`Registration failed: ${insertError.message}`);
            }

            setSubmitted(true);
        } catch (err) {
            setSubmitError(err.message || "Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    if (submitted) {
        return (
            <section id="register" className="py-20 px-4">
                <div className="max-w-md mx-auto bg-glass border border-glass-border backdrop-blur-md rounded-2xl p-8 text-center">
                    <span className="text-5xl mb-4 block">✅</span>
                    <h3 className="text-2xl font-bold text-white mb-2">
                        Registration Successful!
                    </h3>
                    <p className="text-white/50 text-base mb-6">
                        Thank you for registering. We&apos;ll reach out with further details
                        soon.
                    </p>
                    <a
                        href="https://chat.whatsapp.com/DxcxJufXRQq2148y3ffBhH"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe57] text-white font-semibold px-6 py-3 rounded-xl transition-colors duration-200"
                    >
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                        </svg>
                        Join WhatsApp Group
                    </a>
                </div>
            </section>
        );
    }

    return (
        <section id="register" className="py-20 px-4">
            <div className="max-w-lg mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
                    Register
                </h2>

                {/* Payment QR Code */}
                <div className="bg-glass border border-accent-500/30 backdrop-blur-md rounded-2xl p-6 md:p-8 mb-6 text-center">
                    <h3 className="text-lg md:text-xl font-semibold text-white mb-1">
                        Scan & Pay
                    </h3>
                    <p className="text-white/50 text-base mb-5">
                        Scan the QR code below to complete payment, then upload the proof in
                        the form.
                    </p>
                    <div className="inline-block bg-white rounded-2xl p-3 shadow-lg shadow-accent-500/10">
                        <img
                            src={paymentQR}
                            alt="Payment QR Code"
                            className="w-52 h-52 md:w-60 md:h-60 object-contain rounded-xl"
                        />
                    </div>
                </div>

                <form
                    onSubmit={handleSubmit}
                    noValidate
                    className="bg-glass border border-glass-border backdrop-blur-md rounded-2xl p-6 md:p-8 space-y-5"
                >
                    {/* Text fields */}
                    {[
                        { name: "name", label: "Full Name", type: "text" },
                        { name: "rollNumber", label: "Roll Number", type: "text" },
                        { name: "college", label: "College Name", type: "text" },
                        { name: "department", label: "Department", type: "text" },
                        { name: "mobile", label: "Mobile Number", type: "tel" },
                    ].map((field) => (
                        <div key={field.name}>
                            <label
                                htmlFor={field.name}
                                className="block text-base font-medium text-white/60 mb-1.5"
                            >
                                {field.label} <span className="text-accent-400">*</span>
                            </label>
                            <input
                                id={field.name}
                                name={field.name}
                                type={field.type}
                                value={form[field.name]}
                                onChange={handleChange}
                                className="w-full bg-dark-800/60 border border-glass-border rounded-xl px-4 py-3 text-base text-white placeholder-white/20 outline-none focus:border-accent-500 transition-colors duration-200"
                            />
                            {errors[field.name] && (
                                <p className="text-red-400 text-sm mt-1">{errors[field.name]}</p>
                            )}
                        </div>
                    ))}

                    {/* Event Selection — Multi-select dropdown */}
                    <div className="relative">
                        <label className="block text-base font-medium text-white/60 mb-1.5">
                            Event Selection <span className="text-accent-400">*</span>
                        </label>
                        <button
                            type="button"
                            onClick={() => setDropdownOpen((prev) => !prev)}
                            className="w-full bg-dark-800/60 border border-glass-border rounded-xl px-4 py-3 text-base text-left outline-none focus:border-accent-500 transition-colors duration-200 flex items-center justify-between"
                        >
                            <span className={form.selectedEvents.length > 0 ? "text-white" : "text-white/20"}>
                                {form.selectedEvents.length > 0
                                    ? form.selectedEvents.length === eventOptions.length
                                        ? "All Events Selected"
                                        : form.selectedEvents.join(", ")
                                    : "Select events"}
                            </span>
                            <span
                                className={`text-white/40 text-xs transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""
                                    }`}
                            >
                                ▾
                            </span>
                        </button>

                        {dropdownOpen && (
                            <div className="absolute z-30 mt-1 w-full bg-dark-800 border border-glass-border rounded-xl overflow-hidden shadow-xl">
                                {/* Select All */}
                                <label className="flex items-center gap-3 px-4 py-3 hover:bg-dark-700 cursor-pointer border-b border-glass-border">
                                    <input
                                        type="checkbox"
                                        checked={form.selectedEvents.length === eventOptions.length}
                                        onChange={toggleAll}
                                        className="accent-accent-500 w-4 h-4"
                                    />
                                    <span className="text-base text-accent-400 font-medium">
                                        Select All
                                    </span>
                                </label>
                                {eventOptions.map((event) => (
                                    <label
                                        key={event}
                                        className="flex items-center gap-3 px-4 py-3 hover:bg-dark-700 cursor-pointer"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={form.selectedEvents.includes(event)}
                                            onChange={() => toggleEvent(event)}
                                            className="accent-accent-500 w-4 h-4"
                                        />
                                        <span className="text-base text-white/80">{event}</span>
                                    </label>
                                ))}
                            </div>
                        )}
                        {errors.selectedEvents && (
                            <p className="text-red-400 text-sm mt-1">{errors.selectedEvents}</p>
                        )}
                    </div>

                    {/* Transaction ID */}
                    <div>
                        <label
                            htmlFor="transactionId"
                            className="block text-base font-medium text-white/60 mb-1.5"
                        >
                            Transaction ID <span className="text-accent-400">*</span>
                        </label>
                        <input
                            id="transactionId"
                            name="transactionId"
                            type="text"
                            value={form.transactionId}
                            onChange={handleChange}
                            className="w-full bg-dark-800/60 border border-glass-border rounded-xl px-4 py-3 text-base text-white placeholder-white/20 outline-none focus:border-accent-500 transition-colors duration-200"
                        />
                        {errors.transactionId && (
                            <p className="text-red-400 text-sm mt-1">{errors.transactionId}</p>
                        )}
                    </div>

                    {/* File upload */}
                    <div>
                        <label
                            htmlFor="paymentProof"
                            className="block text-base font-medium text-white/60 mb-1.5"
                        >
                            Payment Proof (JPG/PNG, max 2MB){" "}
                            <span className="text-accent-400">*</span>
                        </label>
                        <input
                            id="paymentProof"
                            name="paymentProof"
                            type="file"
                            accept="image/jpeg,image/png"
                            onChange={handleChange}
                            className="w-full text-base text-white/50 file:bg-dark-700 file:text-white file:border-0 file:rounded-lg file:px-4 file:py-2 file:mr-3 file:cursor-pointer file:text-base"
                        />
                        {errors.paymentProof && (
                            <p className="text-red-400 text-sm mt-1">{errors.paymentProof}</p>
                        )}
                        {preview && (
                            <img
                                src={preview}
                                alt="Payment proof preview"
                                className="mt-3 rounded-xl max-h-40 border border-glass-border"
                            />
                        )}
                    </div>

                    {/* Declaration */}
                    <div>
                        <label className="flex items-start gap-3 cursor-pointer">
                            <input
                                type="checkbox"
                                name="declaration"
                                checked={form.declaration}
                                onChange={handleChange}
                                className="mt-1 accent-accent-500 w-4 h-4"
                            />
                            <span className="text-sm text-white/50 leading-relaxed">
                                I declare that the information provided above is accurate and I
                                agree to the terms and conditions of SPECFIESTA 2026.{" "}
                                <span className="text-accent-400">*</span>
                            </span>
                        </label>
                        {errors.declaration && (
                            <p className="text-red-400 text-sm mt-1">{errors.declaration}</p>
                        )}
                    </div>

                    {/* Submit error */}
                    {submitError && (
                        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3">
                            <p className="text-red-400 text-sm">{submitError}</p>
                        </div>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-accent-500 hover:bg-accent-400 disabled:bg-dark-600 disabled:cursor-not-allowed text-dark-950 font-bold py-3 rounded-xl transition-colors duration-200 text-base flex items-center justify-center gap-2"
                    >
                        {loading ? (
                            <>
                                <span className="w-4 h-4 border-2 border-dark-950/30 border-t-dark-950 rounded-full animate-spin" />
                                Submitting...
                            </>
                        ) : (
                            "Submit Registration"
                        )}
                    </button>
                </form>
            </div>
        </section>
    );
}
