import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CyberInput } from "@/components/ui/cyber-input";
import { CyberTextarea } from "@/components/ui/cyber-textarea";
import { createDrizzleEffect } from "@/components/DrizzleEffect";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface InitialSubmissionData {
  title: string;
  description: string;
  pptLink: string;
}

const InitialSubmission = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [formData, setFormData] = useState<InitialSubmissionData>({
    title: "",
    description: "",
    pptLink: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Trigger drizzle effect on input
    if (value) {
      createDrizzleEffect();
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!formData.title.trim() || !formData.description.trim() || !formData.pptLink.trim()) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate API call - replace with actual submission logic
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      toast({
        title: "Submission Successful!",
        description: "Your initial submission has been recorded.",
      });
      
      createDrizzleEffect();
      
      // Reset form
      setFormData({
        title: "",
        description: "",
        pptLink: "",
      });
      
    } catch (error) {
      toast({
        title: "Submission Failed",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      {/* Back Button */}
      <motion.div
        className="absolute top-8 left-8"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Button
          variant="ghost"
          className="cyber-button p-3"
          onClick={() => navigate("/")}
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
      </motion.div>

      {/* Title */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <h1 className="font-space text-4xl md:text-6xl font-bold text-transparent bg-gradient-to-r from-primary to-secondary bg-clip-text glow-text mb-4">
          INITIAL SUBMISSION
        </h1>
        <p className="text-muted-foreground text-lg font-space">
          Submit your project concept and presentation
        </p>
      </motion.div>

      {/* Form */}
      <motion.div
        className="team-info-panel rounded-xl p-8 w-full max-w-2xl"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Project Title */}
          <div className="space-y-2">
            <label className="text-primary font-space font-semibold text-lg">
              Project Title *
            </label>
            <CyberInput
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              placeholder="Enter your project title"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <label className="text-primary font-space font-semibold text-lg">
              Project Description *
            </label>
            <CyberTextarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              placeholder="Describe your project concept, goals, and approach..."
              rows={6}
              required
            />
          </div>

          {/* PPT Link */}
          <div className="space-y-2">
            <label className="text-primary font-space font-semibold text-lg">
              Presentation Link *
            </label>
            <CyberInput
              name="pptLink"
              value={formData.pptLink}
              onChange={handleInputChange}
              placeholder="https://drive.google.com/... or https://slides.com/..."
              type="url"
              required
            />
          </div>

          {/* Submit Button */}
          <motion.div
            className="pt-6"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Button
              type="submit"
              variant="cyber"
              className="w-full py-4 text-lg font-space tracking-wider"
              disabled={isSubmitting}
            >
              {isSubmitting ? "SUBMITTING..." : "SUBMIT PROJECT"}
            </Button>
          </motion.div>
        </form>
      </motion.div>

      {/* Floating Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 bg-primary rounded-full opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [-10, 10, -10],
            x: [-5, 5, -5],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

export default InitialSubmission;