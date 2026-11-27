"use client";

import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Upload, Loader, CheckCircle, AlertCircle } from "lucide-react";

const INDIA_STATES = [
  "Andaman & Nicobar Islands","Andhra Pradesh","Arunachal Pradesh","Assam","Bihar",
  "Chandigarh","Chhattisgarh","Dadra & Nagar Haveli","Daman & Diu","Delhi",
  "Goa","Gujarat","Haryana","Himachal Pradesh","Jammu & Kashmir","Jharkhand",
  "Karnataka","Kerala","Ladakh","Lakshadweep","Madhya Pradesh","Maharashtra",
  "Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Puducherry","Punjab",
  "Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh",
  "Uttarakhand","West Bengal",
];

const STEPS = [
  { id: 1, label: "Missing Person", shortLabel: "Person" },
  { id: 2, label: "Appearance", shortLabel: "Looks" },
  { id: 3, label: "Last Location", shortLabel: "Location" },
  { id: 4, label: "Circumstances", shortLabel: "Details" },
  { id: 5, label: "Your Info", shortLabel: "Reporter" },
  { id: 6, label: "Police Info", shortLabel: "Police" },
  { id: 7, label: "Review", shortLabel: "Submit" },
];

interface MissingPersonFormProps {
  sessionToken: string;
  reporterMobile: string;
  reporterPhotoProof?: string;
  reporterVerificationQuality?: any;
  onClose: () => void;
  onSuccess: (caseData: any) => void;
}

function Field({ label, required, children, className = "" }: any) {
  return (
    <div className={className}>
      <label className="block text-xs font-semibold dark:text-cyber-muted text-light-muted mb-1.5">
        {label} {required && <span className="text-cyber-emergency">*</span>}
        {!required && <span className="text-xs font-normal dark:text-cyber-muted/50 text-gray-400 ml-1">(Optional)</span>}
      </label>
      {children}
    </div>
  );
}

function Input(props: any) {
  return (
    <input
      {...props}
      className="w-full cyber-input dark:bg-cyber-surface bg-white dark:border-cyber-cardBorder border-gray-300 border rounded-lg px-3 py-2.5 text-sm dark:text-cyber-text text-light-text placeholder:dark:text-cyber-muted/50 placeholder:text-gray-400 focus:border-cyber-primary focus:outline-none focus:ring-2 focus:ring-cyber-primary/20"
    />
  );
}

function Select({ options, ...props }: { options: string[]; [key: string]: any }) {
  return (
    <select
      {...props}
      className="w-full cyber-input dark:bg-cyber-surface bg-white dark:border-cyber-cardBorder border-gray-300 border rounded-lg px-3 py-2.5 text-sm dark:text-cyber-text text-light-text focus:border-cyber-primary focus:outline-none focus:ring-2 focus:ring-cyber-primary/20"
    >
      {options.map((o) => (
        <option key={o} value={o}>{o}</option>
      ))}
    </select>
  );
}

function Textarea(props: any) {
  return (
    <textarea
      {...props}
      rows={3}
      className="w-full cyber-input dark:bg-cyber-surface bg-white dark:border-cyber-cardBorder border-gray-300 border rounded-lg px-3 py-2.5 text-sm dark:text-cyber-text text-light-text placeholder:dark:text-cyber-muted/50 placeholder:text-gray-400 focus:border-cyber-primary focus:outline-none focus:ring-2 focus:ring-cyber-primary/20 resize-none"
    />
  );
}

function Radio({ label, value, name, checked, onChange }: any) {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="accent-cyber-primary w-4 h-4"
      />
      <span className="text-sm dark:text-cyber-text text-light-text">{label}</span>
    </label>
  );
}

export default function MissingPersonForm({
  sessionToken,
  reporterMobile,
  reporterPhotoProof,
  reporterVerificationQuality,
  onClose,
  onSuccess,
}: MissingPersonFormProps) {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [photoPreview, setPhotoPreview] = useState("");
  const [declarationChecks, setDeclarationChecks] = useState([false, false, false, false, false, false]);

  const [form, setForm] = useState({
    // Section A
    fullName: "", nickname: "", photoUrl: "", dateOfBirth: "", age: "", gender: "Male",
    height: "", weight: "", skinTone: "", identifyingMarks: "", bloodGroup: "", physicalDisability: "",
    medicalConditions: "", languagesSpoken: "Hindi, English", nationality: "Indian",
    // Section B
    hairColour: "Black", hairStyle: "", eyeColour: "", clothingColour: "", topWear: "", bottomWear: "",
    footwear: "", accessories: "", additionalIdentifyingInfo: "",
    // Section C
    missingDate: "", missingTime: "", country: "India", state: "", district: "", cityVillage: "",
    fullAddress: "", landmark: "", gpsCoordinates: "", lastSeenBy: "",
    // Section D
    whereLastSeen: "", whatDoing: "", circumstances: "", wasTravelling: "No", knownDestination: "",
    wasAccompanied: "No", additionalCircumstances: "", previousIncidents: "",
    // Section E
    reporterName: "", reporterRelation: "", reporterAltMobile: "", reporterEmail: "",
    reporterAddress: "", reporterState: "", reporterDistrict: "", preferredLanguage: "English",
    emergencyContactPerson: "",
    // Section F
    policeStationName: "", policeStationLocation: "", policeState: "", policeDistrict: "",
    officialComplaintRegistered: "No", firGdNumber: "", complaintDate: "",
  });

  const set = (key: string) => (e: any) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const setVal = (key: string, val: any) => setForm((prev) => ({ ...prev, [key]: val }));

  const handlePhotoUpload = (e: any) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) { setError("Photo must be under 10 MB."); return; }
    const allowedTypes = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) { setError("Only JPG, PNG and WEBP images are accepted."); return; }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setPhotoPreview(result);
      setForm((prev) => ({ ...prev, photoUrl: result }));
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    if (step === 1) {
      if (!form.fullName.trim()) return "Full name of missing person is required.";
      if (!form.age || isNaN(Number(form.age))) return "Age is required.";
      if (!form.gender) return "Gender is required.";
      if (!form.height.trim()) return "Height is required.";
    }
    if (step === 3) {
      if (!form.missingDate) return "Missing date is required.";
      if (!form.state) return "State is required.";
      if (!form.district.trim()) return "District is required.";
      if (!form.cityVillage.trim()) return "City/Village is required.";
      if (!form.fullAddress.trim()) return "Last known address is required.";
    }
    if (step === 4) {
      if (!form.circumstances.trim()) return "Circumstances of disappearance are required.";
    }
    if (step === 5) {
      if (!form.reporterName.trim()) return "Your name is required.";
      if (!form.reporterRelation.trim()) return "Relationship to missing person is required.";
      if (!form.reporterAddress.trim()) return "Your address is required.";
      if (!form.reporterState) return "Your state is required.";
    }
    if (step === 7) {
      if (declarationChecks.some((v) => !v)) return "Please confirm all declarations before submitting.";
    }
    return null;
  };

  const nextStep = () => {
    const err = validate();
    if (err) { setError(err); return; }
    setError("");
    setStep((s) => Math.min(s + 1, STEPS.length));
  };

  const handleSubmit = async () => {
    const err = validate();
    if (err) { setError(err); return; }
    setLoading(true);
    setError("");

    try {
      const payload = {
        ...form,
        sessionToken,
        reporterMobile,
        reporterPhotoProof: reporterPhotoProof || null,
        reporterVerificationQuality: reporterVerificationQuality ? JSON.stringify(reporterVerificationQuality) : null,
        wasTravelling: form.wasTravelling === "Yes",
        wasAccompanied: form.wasAccompanied === "Yes",
        officialComplaintRegistered: form.officialComplaintRegistered === "Yes",
        age: parseInt(form.age) || 0,
      };

      const res = await fetch("/api/cases", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (data.success) {
        onSuccess(data.case);
      } else {
        setError(data.error || "Submission failed. Please check your connection and try again.");
      }
    } catch (_e) {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const progress = ((step - 1) / (STEPS.length - 1)) * 100;

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center modal-backdrop overflow-y-auto px-2 py-4">
      <div className="relative dark:bg-cyber-card bg-white border dark:border-cyber-cardBorder border-gray-200 rounded-2xl w-full max-w-3xl shadow-2xl my-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b dark:border-cyber-cardBorder border-gray-200">
          <div>
            <h2 className="font-black dark:text-cyber-text text-light-text text-lg">
              Smart Missing Diary – Report Form
            </h2>
            <p className="text-xs dark:text-cyber-muted text-light-muted">
              Step {step} of {STEPS.length}: {STEPS[step - 1].label}
            </p>
          </div>
          <button onClick={onClose} className="dark:text-cyber-muted text-light-muted hover:text-cyber-emergency">
            <X size={20} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-6 py-3 dark:bg-cyber-surface bg-gray-50 border-b dark:border-cyber-cardBorder border-gray-200">
          <div className="flex gap-1 mb-2">
            {STEPS.map((s) => (
              <button
                key={s.id}
                onClick={() => { if (s.id < step) setStep(s.id); }}
                className={`flex-1 text-[9px] font-bold uppercase tracking-wider py-1 rounded transition-all ${
                  s.id === step
                    ? "bg-cyber-primary text-black"
                    : s.id < step
                    ? "bg-cyber-primary/30 dark:text-cyber-primary text-light-primary cursor-pointer"
                    : "dark:bg-cyber-card bg-gray-200 dark:text-cyber-muted text-light-muted"
                }`}
              >
                {s.shortLabel}
              </button>
            ))}
          </div>
          <div className="h-1 dark:bg-cyber-surface bg-gray-200 rounded-full overflow-hidden">
            <div className="progress-bar h-full" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-right text-xs dark:text-cyber-muted text-light-muted mt-1">{Math.round(progress)}% completed</p>
        </div>

        {/* Content */}
        <div className="p-6 max-h-[65vh] overflow-y-auto space-y-5">
          {/* Section A */}
          {step === 1 && (
            <div className="space-y-4">
              <SectionTitle>Section A: Missing Person Information</SectionTitle>

              <div className="flex flex-col items-center gap-3 p-4 dark:bg-cyber-surface bg-gray-50 rounded-xl border dark:border-cyber-cardBorder border-gray-200 border-dashed">
                {photoPreview ? (
                  <div className="relative">
                    <img src={photoPreview} alt="Preview" className="w-32 h-32 rounded-xl object-cover border-2 border-cyber-primary shadow-neon" />
                    <button
                      onClick={() => { setPhotoPreview(""); setVal("photoUrl", ""); }}
                      className="absolute -top-2 -right-2 bg-cyber-emergency text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                    >×</button>
                  </div>
                ) : (
                  <div className="w-24 h-24 dark:bg-cyber-card bg-gray-200 rounded-xl flex items-center justify-center">
                    <Upload size={28} className="dark:text-cyber-muted text-light-muted" />
                  </div>
                )}
                <label className="cursor-pointer flex items-center gap-2 text-xs dark:text-cyber-primary text-light-primary font-semibold hover:underline">
                  <Upload size={14} />
                  {photoPreview ? "Replace Photo" : "Upload Missing Person Photo"}
                  <input type="file" accept=".jpg,.jpeg,.png,.webp" className="hidden" onChange={handlePhotoUpload} />
                </label>
                <p className="text-xs dark:text-cyber-muted text-light-muted">JPG/PNG/WEBP · Max 10 MB</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Full Name" required className="sm:col-span-2">
                  <Input placeholder="As per official documents" value={form.fullName} onChange={set("fullName")} />
                </Field>
                <Field label="Nickname / Other Name">
                  <Input placeholder="Common name or alias" value={form.nickname} onChange={set("nickname")} />
                </Field>
                <Field label="Date of Birth">
                  <Input type="date" value={form.dateOfBirth} onChange={set("dateOfBirth")} />
                </Field>
                <Field label="Approximate Age" required>
                  <Input type="number" min="0" max="120" placeholder="In years" value={form.age} onChange={set("age")} />
                </Field>
                <Field label="Gender" required>
                  <Select options={["Male", "Female", "Transgender", "Other", "Unknown"]} value={form.gender} onChange={set("gender")} />
                </Field>
                <Field label="Height" required>
                  <Input placeholder="e.g. 5ft 4in or 162 cm" value={form.height} onChange={set("height")} />
                </Field>
                <Field label="Weight">
                  <Input placeholder="e.g. 55 kg" value={form.weight} onChange={set("weight")} />
                </Field>
                <Field label="Skin Tone">
                  <Select options={["", "Fair", "Wheatish", "Medium Brown", "Dark Brown", "Very Dark", "Other"]} value={form.skinTone} onChange={set("skinTone")} />
                </Field>
                <Field label="Identifying Marks" required className="sm:col-span-2">
                  <Input placeholder="Scars, birthmarks, tattoos, disabilities..." value={form.identifyingMarks} onChange={set("identifyingMarks")} />
                </Field>
                <Field label="Blood Group">
                  <Select options={["", "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-", "Unknown"]} value={form.bloodGroup} onChange={set("bloodGroup")} />
                </Field>
                <Field label="Physical Disability">
                  <Input placeholder="If any visible disability" value={form.physicalDisability} onChange={set("physicalDisability")} />
                </Field>
                <Field label="Medical Conditions">
                  <Input placeholder="Important for welfare (restricted access)" value={form.medicalConditions} onChange={set("medicalConditions")} />
                </Field>
                <Field label="Languages Spoken">
                  <Input placeholder="e.g. Hindi, Bengali, English" value={form.languagesSpoken} onChange={set("languagesSpoken")} />
                </Field>
              </div>
            </div>
          )}

          {/* Section B */}
          {step === 2 && (
            <div className="space-y-4">
              <SectionTitle>Section B: Physical Appearance & Clothing</SectionTitle>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Hair Colour">
                  <Select options={["Black", "Dark Brown", "Medium Brown", "Light Brown", "Blonde", "Red", "Grey", "White", "Dyed"]} value={form.hairColour} onChange={set("hairColour")} />
                </Field>
                <Field label="Hair Style">
                  <Input placeholder="e.g. Short, Long wavy, Braided, Bald" value={form.hairStyle} onChange={set("hairStyle")} />
                </Field>
                <Field label="Eye Colour">
                  <Input placeholder="e.g. Dark Brown, Hazel" value={form.eyeColour} onChange={set("eyeColour")} />
                </Field>
                <Field label="Clothing Colour">
                  <Input placeholder="e.g. Navy Blue and Grey" value={form.clothingColour} onChange={set("clothingColour")} />
                </Field>
                <Field label="Shirt / Top Description" className="sm:col-span-2">
                  <Input placeholder="Colour, type (shirt/kurta/saree), pattern, logo" value={form.topWear} onChange={set("topWear")} />
                </Field>
                <Field label="Trousers / Lower Clothing" className="sm:col-span-2">
                  <Input placeholder="Colour and type (jeans, salwar, dhoti, leggings)" value={form.bottomWear} onChange={set("bottomWear")} />
                </Field>
                <Field label="Footwear">
                  <Input placeholder="e.g. Black leather shoes, brown sandals" value={form.footwear} onChange={set("footwear")} />
                </Field>
                <Field label="Accessories">
                  <Input placeholder="Bag, watch, jewellery, spectacles, headscarf" value={form.accessories} onChange={set("accessories")} />
                </Field>
                <Field label="Additional Identifying Information" className="sm:col-span-2">
                  <Textarea placeholder="Any other physical features that could help identify the person" value={form.additionalIdentifyingInfo} onChange={set("additionalIdentifyingInfo")} />
                </Field>
              </div>
            </div>
          )}

          {/* Section C: Last Known Location */}
          {step === 3 && (
            <div className="space-y-4">
              <SectionTitle>Section C: Last Known Location & Circumstances</SectionTitle>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Missing Date" required>
                  <Input type="date" value={form.missingDate} onChange={set("missingDate")} />
                </Field>
                <Field label="Approximate Missing Time">
                  <Input type="time" value={form.missingTime} onChange={set("missingTime")} />
                </Field>
                <Field label="State / Union Territory" required>
                  <select
                    value={form.state}
                    onChange={set("state")}
                    className="w-full cyber-input dark:bg-cyber-surface bg-white dark:border-cyber-cardBorder border-gray-300 border rounded-lg px-3 py-2.5 text-sm dark:text-cyber-text text-light-text focus:border-cyber-primary focus:outline-none focus:ring-2 focus:ring-cyber-primary/20"
                  >
                    <option value="">Select State/UT</option>
                    {INDIA_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </Field>
                <Field label="District" required>
                  <Input placeholder="District" value={form.district} onChange={set("district")} />
                </Field>
                <Field label="City / Town / Village" required>
                  <Input placeholder="City, Town or Village name" value={form.cityVillage} onChange={set("cityVillage")} />
                </Field>
                <Field label="Nearby Landmark">
                  <Input placeholder="Prominent nearby feature or building" value={form.landmark} onChange={set("landmark")} />
                </Field>
                <Field label="Full Last Known Address" required className="sm:col-span-2">
                  <Textarea placeholder="Complete address description of where the person was last seen" value={form.fullAddress} onChange={set("fullAddress")} />
                </Field>
                <Field label="GPS Coordinates">
                  <Input placeholder="e.g. 22.5726, 88.3639" value={form.gpsCoordinates} onChange={set("gpsCoordinates")} />
                </Field>
                <Field label="Last Seen By">
                  <Input placeholder="Who last saw the person and in what capacity?" value={form.lastSeenBy} onChange={set("lastSeenBy")} />
                </Field>
              </div>
            </div>
          )}

          {/* Section D */}
          {step === 4 && (
            <div className="space-y-4">
              <SectionTitle>Section D: Circumstances of Disappearance</SectionTitle>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Where was the person last seen?" className="sm:col-span-2">
                  <Input placeholder="Specific location description" value={form.whereLastSeen} onChange={set("whereLastSeen")} />
                </Field>
                <Field label="What was the person doing?" className="sm:col-span-2">
                  <Input placeholder="Activities at the time of disappearance" value={form.whatDoing} onChange={set("whatDoing")} />
                </Field>
                <Field label="Circumstances of Disappearance" required className="sm:col-span-2">
                  <Textarea placeholder="Describe in detail how the disappearance occurred..." value={form.circumstances} onChange={set("circumstances")} />
                </Field>

                <Field label="Was the person travelling?">
                  <div className="flex gap-6 mt-1">
                    <Radio label="Yes" value="Yes" name="wasTravelling" checked={form.wasTravelling === "Yes"} onChange={(v: string) => setVal("wasTravelling", v)} />
                    <Radio label="No" value="No" name="wasTravelling" checked={form.wasTravelling === "No"} onChange={(v: string) => setVal("wasTravelling", v)} />
                  </div>
                </Field>
                <Field label="Was the person accompanied?">
                  <div className="flex gap-6 mt-1">
                    <Radio label="Yes" value="Yes" name="wasAccompanied" checked={form.wasAccompanied === "Yes"} onChange={(v: string) => setVal("wasAccompanied", v)} />
                    <Radio label="No" value="No" name="wasAccompanied" checked={form.wasAccompanied === "No"} onChange={(v: string) => setVal("wasAccompanied", v)} />
                  </div>
                </Field>
                {form.wasTravelling === "Yes" && (
                  <Field label="Known Destination" className="sm:col-span-2">
                    <Input placeholder="Where was the person headed?" value={form.knownDestination} onChange={set("knownDestination")} />
                  </Field>
                )}
                <Field label="Additional Circumstances" className="sm:col-span-2">
                  <Textarea placeholder="Any other relevant information about the circumstances" value={form.additionalCircumstances} onChange={set("additionalCircumstances")} />
                </Field>
                <Field label="Previous Missing Incidents" className="sm:col-span-2">
                  <Textarea placeholder="Have they gone missing before? If yes, provide details" value={form.previousIncidents} onChange={set("previousIncidents")} />
                </Field>
              </div>
            </div>
          )}

          {/* Section E */}
          {step === 5 && (
            <div className="space-y-4">
              <SectionTitle>Section E: Your Information (Guardian / Reporter)</SectionTitle>
              <div className="dark:bg-cyber-surface bg-blue-50 border dark:border-cyber-cardBorder border-blue-200 rounded-xl p-3 text-xs dark:text-cyber-muted text-blue-700">
                Your verified mobile number is pre-filled from OTP verification. This information is kept confidential.
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Your Full Name" required>
                  <Input placeholder="As per ID" value={form.reporterName} onChange={set("reporterName")} />
                </Field>
                <Field label="Relation with Missing Person" required>
                  <Input placeholder="e.g. Father, Mother, Brother, Friend" value={form.reporterRelation} onChange={set("reporterRelation")} />
                </Field>
                <Field label="Verified Mobile Number" required>
                  <Input value={reporterMobile} readOnly className="opacity-70 cursor-not-allowed" />
                </Field>
                <Field label="Alternative Mobile">
                  <Input type="tel" placeholder="Alternative contact number" value={form.reporterAltMobile} onChange={set("reporterAltMobile")} />
                </Field>
                <Field label="Email Address">
                  <Input type="email" placeholder="For case updates" value={form.reporterEmail} onChange={set("reporterEmail")} />
                </Field>
                <Field label="Emergency Contact Person">
                  <Input placeholder="Name and mobile of secondary contact" value={form.emergencyContactPerson} onChange={set("emergencyContactPerson")} />
                </Field>
                <Field label="Your Full Address" required className="sm:col-span-2">
                  <Textarea placeholder="Complete residential or contact address" value={form.reporterAddress} onChange={set("reporterAddress")} />
                </Field>
                <Field label="Your State" required>
                  <select value={form.reporterState} onChange={set("reporterState")} className="w-full cyber-input dark:bg-cyber-surface bg-white dark:border-cyber-cardBorder border-gray-300 border rounded-lg px-3 py-2.5 text-sm dark:text-cyber-text text-light-text focus:border-cyber-primary focus:outline-none">
                    <option value="">Select State/UT</option>
                    {INDIA_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </Field>
                <Field label="Your District">
                  <Input placeholder="Your district" value={form.reporterDistrict} onChange={set("reporterDistrict")} />
                </Field>
                <Field label="Preferred Communication Language">
                  <Select options={["English", "Hindi", "Bengali", "Marathi", "Tamil", "Telugu", "Kannada", "Malayalam", "Gujarati", "Other"]} value={form.preferredLanguage} onChange={set("preferredLanguage")} />
                </Field>
              </div>
            </div>
          )}

          {/* Section F */}
          {step === 6 && (
            <div className="space-y-4">
              <SectionTitle>Section F: Police Complaint Information</SectionTitle>
              <div className="dark:bg-cyber-surface bg-yellow-50 border dark:border-yellow-500/30 border-yellow-200 rounded-xl p-3 text-xs dark:text-yellow-400 text-yellow-700">
                ⚠️ This platform's Application ID is NOT an official police complaint number. We strongly recommend also filing a formal FIR or General Diary Entry at your nearest police station.
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="Have you filed an official police complaint?" className="sm:col-span-2">
                  <div className="flex gap-6 mt-1">
                    <Radio label="Yes" value="Yes" name="officialComplaint" checked={form.officialComplaintRegistered === "Yes"} onChange={(v: string) => setVal("officialComplaintRegistered", v)} />
                    <Radio label="No" value="No" name="officialComplaint" checked={form.officialComplaintRegistered === "No"} onChange={(v: string) => setVal("officialComplaintRegistered", v)} />
                  </div>
                </Field>
                {form.officialComplaintRegistered === "Yes" && (
                  <>
                    <Field label="Police Station Name">
                      <Input placeholder="Name of police station" value={form.policeStationName} onChange={set("policeStationName")} />
                    </Field>
                    <Field label="Police Station Location">
                      <Input placeholder="Address / area of police station" value={form.policeStationLocation} onChange={set("policeStationLocation")} />
                    </Field>
                    <Field label="Police Station State">
                      <select value={form.policeState} onChange={set("policeState")} className="w-full cyber-input dark:bg-cyber-surface bg-white dark:border-cyber-cardBorder border-gray-300 border rounded-lg px-3 py-2.5 text-sm dark:text-cyber-text text-light-text focus:border-cyber-primary focus:outline-none">
                        <option value="">Select State/UT</option>
                        {INDIA_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </Field>
                    <Field label="Police Station District">
                      <Input placeholder="Police station district" value={form.policeDistrict} onChange={set("policeDistrict")} />
                    </Field>
                    <Field label="FIR / GD / Diary Number">
                      <Input placeholder="Official complaint reference number" value={form.firGdNumber} onChange={set("firGdNumber")} />
                    </Field>
                    <Field label="Complaint Date">
                      <Input type="date" value={form.complaintDate} onChange={set("complaintDate")} />
                    </Field>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Step 7: Declaration + Review */}
          {step === 7 && (
            <div className="space-y-5">
              <SectionTitle>Review Summary & Legal Declaration</SectionTitle>

              {/* Review Summary */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 dark:bg-cyber-surface bg-gray-50 rounded-xl p-4 border dark:border-cyber-cardBorder border-gray-200">
                <ReviewItem label="Name" value={form.fullName} />
                <ReviewItem label="Age / Gender" value={`${form.age} / ${form.gender}`} />
                <ReviewItem label="Height" value={form.height} />
                <ReviewItem label="Missing Date" value={form.missingDate} />
                <ReviewItem label="Last Location" value={`${form.cityVillage}, ${form.district}, ${form.state}`} />
                <ReviewItem label="Clothing" value={`${form.topWear || ""} ${form.bottomWear || ""}`.trim() || "Not specified"} />
                <ReviewItem label="Your Name" value={form.reporterName} />
                <ReviewItem label="Your Relation" value={form.reporterRelation} />
                <ReviewItem label="Verified Mobile" value={reporterMobile} />
                <ReviewItem label="Police Complaint" value={form.officialComplaintRegistered === "Yes" ? `Yes – ${form.firGdNumber || "Registered"}` : "Not yet filed"} />
              </div>

              {/* Declarations */}
              <div className="space-y-3">
                <h3 className="font-bold dark:text-cyber-text text-light-text text-sm">Legal Declarations</h3>
                {[
                  "The information I have provided is accurate and truthful to the best of my knowledge.",
                  "I am authorized to submit this missing person report on behalf of the concerned family.",
                  "I understand that intentionally submitting false information may have legal consequences under applicable Indian laws.",
                  "I consent to the processing of the submitted information for the purpose of this missing person assistance platform.",
                  "I understand and consent to the public sharing of the missing person's details (excluding private guardian contact data) as described in this platform's privacy guidelines.",
                  "I understand this platform's Application ID is not equivalent to or a replacement for an official police FIR or Missing Person Diary.",
                ].map((decl, i) => (
                  <label key={i} className="flex items-start gap-3 cursor-pointer group p-3 dark:bg-cyber-surface bg-gray-50 rounded-lg border dark:border-cyber-cardBorder border-gray-200 hover:dark:border-cyber-primary hover:border-light-primary transition-colors">
                    <input
                      type="checkbox"
                      checked={declarationChecks[i]}
                      onChange={(e) => {
                        const updated = [...declarationChecks];
                        updated[i] = e.target.checked;
                        setDeclarationChecks(updated);
                      }}
                      className="mt-0.5 w-4 h-4 accent-cyber-primary flex-shrink-0"
                    />
                    <span className="text-sm dark:text-cyber-muted text-light-muted leading-relaxed">{decl}</span>
                  </label>
                ))}
              </div>

              <div className="dark:bg-cyber-surface bg-yellow-50 border dark:border-yellow-500/30 border-yellow-200 rounded-xl p-3 text-xs dark:text-yellow-400 text-yellow-700">
                ⚠️ Submitting false information, impersonating another person or misusing this platform may result in legal action under applicable Indian laws. This is an AI-assisted prototype and does not replace an official police complaint, FIR or Missing Person Diary.
              </div>
            </div>
          )}

          {/* Error Display */}
          {error && (
            <div className="flex items-start gap-2 bg-cyber-emergency/10 border border-cyber-emergency/30 text-cyber-emergency rounded-xl px-4 py-3 text-sm">
              <AlertCircle size={16} className="flex-shrink-0 mt-0.5" />
              {error}
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="flex items-center justify-between gap-3 px-6 py-4 border-t dark:border-cyber-cardBorder border-gray-200">
          <button
            onClick={() => { setStep((s) => Math.max(s - 1, 1)); setError(""); }}
            disabled={step === 1}
            className="flex items-center gap-2 dark:bg-cyber-surface bg-gray-100 dark:text-cyber-muted text-light-muted font-semibold px-5 py-2.5 rounded-xl transition-all disabled:opacity-30 hover:dark:bg-cyber-cardBorder hover:bg-gray-200 text-sm"
          >
            <ChevronLeft size={16} />
            Previous
          </button>

          <span className="text-xs dark:text-cyber-muted text-light-muted">
            {step} / {STEPS.length}
          </span>

          {step < STEPS.length ? (
            <button
              onClick={nextStep}
              className="flex items-center gap-2 bg-gradient-to-r from-cyber-primary to-cyber-secondary text-white font-bold px-5 py-2.5 rounded-xl transition-all hover:opacity-90 text-sm"
            >
              Next
              <ChevronRight size={16} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex items-center gap-2 bg-cyber-success hover:bg-green-500 text-white font-bold px-6 py-2.5 rounded-xl transition-all disabled:opacity-50 text-sm"
            >
              {loading ? (
                <>
                  <Loader size={16} className="spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <CheckCircle size={16} />
                  SUBMIT REPORT
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-sm font-black dark:text-cyber-primary text-light-primary uppercase tracking-wider border-b dark:border-cyber-cardBorder border-gray-200 pb-2">
      {children}
    </h3>
  );
}

function ReviewItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-xs dark:text-cyber-muted text-light-muted block">{label}</span>
      <span className="text-sm dark:text-cyber-text text-light-text font-semibold">{value || "—"}</span>
    </div>
  );
}
