import { useState } from "react";
import { Mail, User, CheckCircle, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { validateLeadForm, ValidationError } from "@/lib/validation";
import { useLeadStore } from "@/lib/lead-store";

// Custom hook for form state management
const useLeadForm = () => {
  const initialState = {
    name: "",
    email: "",
    industry: "",
  };

  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState<ValidationError[]>([]);

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    clearError(field);
  };

  const clearError = (field: string) => {
    if (errors.some((e) => e.field === field)) {
      setErrors((prev) => prev.filter((e) => e.field !== field));
    }
  };

  const resetForm = () => {
    setFormData(initialState);
    setErrors([]);
  };

  return { formData, errors, updateField, resetForm, setErrors };
};

// API service module
const leadService = {
  async submitLead(data: { name: string; email: string; industry: string }) {
    const response = await fetch(
      "https://ytyopyznqpnylebzibby.supabase.co/functions/v1/clever-task",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl0eW9weXpucXBueWxlYnppYmJ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ1NTI3NTUsImV4cCI6MjA3MDEyODc1NX0.nr9WV_ybqZ6PpWT6GjAQm0Bsdr-Q5IejEhToV34VY4E",
        },
        body: JSON.stringify(data),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Submission failed");
    }

    return response.json();
  },
};

// UI Components
const FormField = ({
  icon: Icon,
  field,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
  ...props
}: {
  icon: React.ComponentType<{ className?: string }>;
  field: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder: string;
  type?: string;
}) => (
  <div className="space-y-2">
    <div className="relative">
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
      <Input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={`pl-10 h-12 bg-input border-border text-foreground placeholder:text-muted-foreground transition-smooth ${
          error ? "border-destructive" : "focus:border-accent focus:shadow-glow"
        }`}
        {...props}
      />
    </div>
    {error && (
      <p className="text-destructive text-sm animate-fade-in">{error}</p>
    )}
  </div>
);

const IndustrySelect = ({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) => {
  const industries = [
    { value: "technology", label: "Technology" },
    { value: "healthcare", label: "Healthcare" },
    { value: "finance", label: "Finance" },
    { value: "education", label: "Education" },
    { value: "retail", label: "Retail & E-commerce" },
    { value: "manufacturing", label: "Manufacturing" },
    { value: "consulting", label: "Consulting" },
    { value: "other", label: "Other" },
  ];

  return (
    <div className="space-y-2">
      <div className="relative">
        <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground z-10" />
        <Select value={value} onValueChange={onChange}>
          <SelectTrigger
            className={`pl-10 h-12 bg-input border-border text-foreground transition-smooth ${
              error
                ? "border-destructive"
                : "focus:border-accent focus:shadow-glow"
            }`}
          >
            <SelectValue placeholder="Select your industry" />
          </SelectTrigger>
          <SelectContent>
            {industries.map((industry) => (
              <SelectItem key={industry.value} value={industry.value}>
                {industry.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      {error && (
        <p className="text-destructive text-sm animate-fade-in">{error}</p>
      )}
    </div>
  );
};

const SuccessCard = ({
  leadCount,
  onReset,
}: {
  leadCount: number;
  onReset: () => void;
}) => (
  <div className="w-full max-w-md mx-auto">
    <div className="bg-gradient-card p-8 rounded-2xl shadow-card border border-border backdrop-blur-sm animate-slide-up text-center">
      <div className="relative mb-6">
        <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto shadow-glow animate-glow">
          <CheckCircle className="w-10 h-10 text-primary-foreground" />
        </div>
      </div>

      <h2 className="text-3xl font-bold text-foreground mb-3">
        Welcome aboard! 🎉
      </h2>
      <p className="text-muted-foreground mb-2">
        Thanks for joining! We'll be in touch soon with updates.
      </p>
      <p className="text-sm text-accent mb-8">
        You're #{leadCount} in this session
      </p>

      <div className="space-y-4">
        <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
          <p className="text-sm text-foreground">
            💡 <strong>What's next?</strong>
            <br />
            We'll send you exclusive updates, early access, and
            behind-the-scenes content.
          </p>
        </div>

        <Button
          onClick={onReset}
          variant="outline"
          className="w-full border-border hover:bg-accent/10 transition-smooth group"
        >
          Submit Another Lead
          <User className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Follow our journey on social media for real-time updates
        </p>
      </div>
    </div>
  </div>
);

const LeadFormCard = ({ children }: { children: React.ReactNode }) => (
  <div className="w-full max-w-md mx-auto">
    <div className="bg-gradient-card p-8 rounded-2xl shadow-card border border-border backdrop-blur-sm animate-slide-up">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow">
          <Mail className="w-8 h-8 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Join Our Community
        </h2>
        <p className="text-muted-foreground">
          Be the first to know when we launch
        </p>
      </div>
      {children}
    </div>
  </div>
);

// Main Component
export const LeadCaptureForm = () => {
  const { formData, errors, updateField, resetForm, setErrors } = useLeadForm();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { leads, addLead } = useLeadStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateLeadForm(formData);
    setErrors(validationErrors);

    if (validationErrors.length > 0) return;

    try {
      await leadService.submitLead(formData);
      await addLead({
        ...formData,
        submitted_at: new Date().toISOString(),
      });
      setIsSubmitted(true);
      resetForm();
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  const getError = (field: string) =>
    errors.find((e) => e.field === field)?.message;

  if (isSubmitted) {
    return (
      <SuccessCard
        leadCount={leads.length}
        onReset={() => setIsSubmitted(false)}
      />
    );
  }

  return (
    <LeadFormCard>
      <form onSubmit={handleSubmit} className="space-y-6">
        <FormField
          icon={User}
          field="name"
          value={formData.name}
          onChange={(value) => updateField("name", value)}
          error={getError("name")}
          placeholder="Your name"
        />

        <FormField
          icon={Mail}
          field="email"
          value={formData.email}
          onChange={(value) => updateField("email", value)}
          error={getError("email")}
          placeholder="your@email.com"
          type="email"
        />

        <IndustrySelect
          value={formData.industry}
          onChange={(value) => updateField("industry", value)}
          error={getError("industry")}
        />

        <Button
          type="submit"
          className="w-full h-12 bg-gradient-primary text-primary-foreground font-semibold rounded-lg shadow-glow hover:shadow-[0_0_60px_hsl(210_100%_60%/0.3)] transition-smooth transform hover:scale-[1.02]"
        >
          <CheckCircle className="w-5 h-5 mr-2" />
          Get Early Access
        </Button>
      </form>

      <p className="text-xs text-muted-foreground text-center mt-6">
        By submitting, you agree to receive updates. Unsubscribe anytime.
      </p>
    </LeadFormCard>
  );
};
