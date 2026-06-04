import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Logo } from "@/components/Logo";
import { FirebaseNotice } from "@/components/FirebaseNotice";
import {
  LogOut,
  Trash2,
  Calendar,
  User,
  Phone,
  Mail,
  Users,
} from "lucide-react";
import {
  clearAdminSession,
  isAdminLoggedIn,
  setAdminLoggedIn,
  verifyAdminCredentials,
} from "@/lib/adminAuth";
import { isFirebaseConfigured } from "@/lib/firebase";
import { deleteBooking, getBookings, type Booking } from "@/lib/bookings";
import { SITE } from "@/lib/site";

type LoginForm = { username: string; password: string };

export function AdminDashboard() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loginError, setLoginError] = useState("");
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit } = useForm<LoginForm>();

  const loadBookings = async () => {
    if (!isFirebaseConfigured()) return;
    setLoading(true);
    try {
      setBookings(await getBookings());
    } catch {
      setBookings([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const authed = isAdminLoggedIn();
    setLoggedIn(authed);
    if (authed) loadBookings();
  }, []);

  const onLogin = (data: LoginForm) => {
    setLoginError("");
    if (verifyAdminCredentials(data.username, data.password)) {
      setAdminLoggedIn();
      setLoggedIn(true);
      loadBookings();
      return;
    }
    setLoginError("Invalid username or password");
  };

  const logout = () => {
    clearAdminSession();
    setLoggedIn(false);
    setBookings([]);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this booking?")) return;
    try {
      await deleteBooking(id);
      await loadBookings();
    } catch {
      alert("Delete failed");
    }
  };

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  if (!loggedIn) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-4 bg-midnight pattern-dots">
        <div className="w-full max-w-md bg-white p-10 shadow-2xl border-t-4 border-saffron">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <Logo variant="icon" size="lg" showWordmark={false} linkToHome={false} />
            </div>
            <h1 className="font-display text-2xl text-midnight">Admin Access</h1>
            <p className="text-warm-gray text-sm mt-2">
              {SITE.name} — sign in to manage bookings
            </p>
          </div>
          {loginError && (
            <p className="mb-4 text-sm text-red-600 bg-red-50 p-3">{loginError}</p>
          )}
          <form onSubmit={handleSubmit(onLogin)} className="space-y-5">
            <div>
              <label className="text-xs uppercase tracking-wider font-semibold">
                Username
              </label>
              <input
                type="text"
                autoComplete="username"
                {...register("username", { required: true })}
                className="mt-1 w-full border border-midnight/20 px-4 py-3 focus:border-saffron outline-none"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider font-semibold">
                Password
              </label>
              <input
                type="password"
                autoComplete="current-password"
                {...register("password", { required: true })}
                className="mt-1 w-full border border-midnight/20 px-4 py-3 focus:border-saffron outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-midnight text-cream py-3 uppercase tracking-widest text-sm font-semibold"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 min-h-[80vh] bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-midnight/10 shadow-lg p-6 md:p-10">
          <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
            <div className="flex items-center gap-4">
              <Logo variant="icon" size="sm" showWordmark={false} linkToHome={false} />
              <div>
                <h1 className="font-display text-3xl text-midnight">Bookings</h1>
                <p className="text-warm-gray text-sm mt-1">
                  Stored in Firebase Firestore
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={logout}
              className="flex items-center gap-2 bg-red-700 text-white px-4 py-2 text-sm"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>

          {!isFirebaseConfigured() && (
            <div className="mb-6">
              <FirebaseNotice />
            </div>
          )}

          <div className="mb-6 p-4 bg-midnight/5 border-l-4 border-saffron">
            <p className="font-semibold text-midnight">
              Total: {bookings.length}
              {loading && " (loading…)"}
            </p>
          </div>

          {bookings.length === 0 ? (
            <div className="text-center py-16 text-warm-gray">
              <Calendar className="w-12 h-12 mx-auto mb-4 opacity-40" />
              No bookings yet
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-midnight/10 text-left text-xs uppercase tracking-wider text-warm-gray">
                    <th className="py-3 pr-4">Guest</th>
                    <th className="py-3 pr-4">Contact</th>
                    <th className="py-3 pr-4">Dates</th>
                    <th className="py-3 pr-4">Guests</th>
                    <th className="py-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id} className="border-b border-midnight/5 hover:bg-cream/50">
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-2 font-medium text-midnight">
                          <User className="w-4 h-4 text-saffron" />
                          {b.name}
                        </div>
                        {b.roomType && (
                          <p className="text-xs text-warm-gray mt-1">{b.roomType}</p>
                        )}
                      </td>
                      <td className="py-4 pr-4">
                        <div className="flex items-center gap-1 text-warm-gray">
                          <Phone className="w-3 h-3" /> {b.phone}
                        </div>
                        <div className="flex items-center gap-1 text-warm-gray mt-1 truncate max-w-[180px]">
                          <Mail className="w-3 h-3 shrink-0" /> {b.email}
                        </div>
                      </td>
                      <td className="py-4 pr-4 whitespace-nowrap">
                        {formatDate(b.checkIn)} → {formatDate(b.checkOut)}
                      </td>
                      <td className="py-4 pr-4">
                        <span className="flex items-center gap-1">
                          <Users className="w-4 h-4" /> {b.guests}
                        </span>
                      </td>
                      <td className="py-4">
                        <button
                          type="button"
                          onClick={() => handleDelete(b.id)}
                          className="text-red-600 hover:text-red-800"
                          title="Delete"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
