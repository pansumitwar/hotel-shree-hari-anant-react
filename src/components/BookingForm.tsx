import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import {
  Calendar,
  Users,
  Mail,
  Phone,
  User,
  AlertCircle,
  Bed,
} from "lucide-react";
import { FirebaseNotice } from "@/components/FirebaseNotice";
import { saveBooking } from "@/lib/bookings";
import { isFirebaseConfigured } from "@/lib/firebase";
import { SITE } from "@/lib/site";

type BookingFormData = {
  name: string;
  phone: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  roomType: string;
};

export function BookingForm() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm<BookingFormData>();

  const checkIn = watch("checkIn");
  const today = new Date().toISOString().split("T")[0];

  const onSubmit = async (data: BookingFormData) => {
    if (!isFirebaseConfigured()) {
      setError("Online booking is not set up yet. Please call us directly.");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await saveBooking({
        name: data.name.trim(),
        phone: data.phone.trim(),
        email: data.email.trim(),
        checkIn: data.checkIn,
        checkOut: data.checkOut,
        guests: Number(data.guests),
        roomType: data.roomType || undefined,
      });

      reset();
      setSuccess(true);
      setTimeout(() => navigate("/"), 4000);
    } catch {
      setError(
        "We could not save your request. Please call us directly or try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="text-center py-16 px-6 bg-midnight text-cream">
        <h3 className="font-display text-3xl text-saffron-light mb-4">
          Request Received
        </h3>
        <p className="text-cream/80 max-w-md mx-auto">
          Thank you for choosing {SITE.name}. We will contact you shortly to
          confirm your reservation.
        </p>
        <p className="text-sm text-cream/50 mt-6">Redirecting to home…</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <FirebaseNotice />
      {error && (
        <div className="flex gap-3 p-4 bg-red-50 border border-red-200 text-red-800 text-sm">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6">
        <Field label="Full Name *" error={errors.name?.message}>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-gray" />
            <input
              type="text"
              {...register("name", {
                required: "Name is required",
                minLength: { value: 2, message: "At least 2 characters" },
              })}
              className={inputClass(!!errors.name)}
              placeholder="Your name"
            />
          </div>
        </Field>

        <Field label="Phone *" error={errors.phone?.message}>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-gray" />
            <input
              type="tel"
              {...register("phone", {
                required: "Phone is required",
                pattern: {
                  value: /^[0-9]{10}$/,
                  message: "Enter 10-digit mobile number",
                },
              })}
              className={inputClass(!!errors.phone)}
              placeholder="10-digit number"
            />
          </div>
        </Field>
      </div>

      <Field label="Email *" error={errors.email?.message}>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-gray" />
          <input
            type="email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: "Invalid email",
              },
            })}
            className={inputClass(!!errors.email)}
            placeholder="you@email.com"
          />
        </div>
      </Field>

      <Field label="Room preference" error={errors.roomType?.message}>
        <div className="relative">
          <Bed className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-gray" />
          <select {...register("roomType")} className={inputClass(false)} defaultValue="">
            <option value="">No preference</option>
            <option value="Deluxe Himalayan">Deluxe Himalayan</option>
            <option value="Standard Comfort">Standard Comfort</option>
            <option value="Family Suite">Family Suite</option>
          </select>
        </div>
      </Field>

      <div className="grid md:grid-cols-2 gap-6">
        <Field label="Check-in *" error={errors.checkIn?.message}>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-gray" />
            <input
              type="date"
              min={today}
              {...register("checkIn", {
                required: "Required",
                validate: (v) => v >= today || "Cannot be in the past",
              })}
              className={inputClass(!!errors.checkIn)}
            />
          </div>
        </Field>

        <Field label="Check-out *" error={errors.checkOut?.message}>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-gray" />
            <input
              type="date"
              min={checkIn || today}
              {...register("checkOut", {
                required: "Required",
                validate: (v, form) =>
                  v > form.checkIn || "Must be after check-in",
              })}
              className={inputClass(!!errors.checkOut)}
            />
          </div>
        </Field>
      </div>

      <Field label="Guests *" error={errors.guests?.message}>
        <div className="relative">
          <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-gray" />
          <select
            {...register("guests", { required: "Select guests" })}
            className={inputClass(!!errors.guests)}
            defaultValue=""
          >
            <option value="">Select</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n === 5 ? "5+ Guests" : `${n} Guest${n > 1 ? "s" : ""}`}
              </option>
            ))}
          </select>
        </div>
      </Field>

      <button
        type="submit"
        disabled={isSubmitting || !isFirebaseConfigured()}
        className="w-full bg-midnight text-cream py-4 font-semibold uppercase tracking-widest text-sm hover:bg-midnight-light disabled:opacity-50 transition-colors"
      >
        {isSubmitting ? "Sending…" : "Submit Reservation Request"}
      </button>

      <p className="text-center text-warm-gray text-sm pt-4 border-t">
        Prefer to speak?{" "}
        <a href={SITE.phoneTel} className="text-midnight font-semibold hover:text-saffron">
          {SITE.phoneDisplay}
        </a>
      </p>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wider text-midnight font-semibold mb-2">
        {label}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full pl-10 pr-4 py-3 bg-cream border ${
    hasError ? "border-red-400" : "border-midnight/15"
  } focus:border-saffron focus:ring-1 focus:ring-saffron outline-none transition`;
}
