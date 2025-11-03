import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Send, Instagram, Music2 } from "lucide-react";
import { SiLinkedin, SiTiktok } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  // CONTENT: Your contact information
  const contactInfo = {
    email: "dream192106@gmail.com",
    instagram: "@yedidya214",
    tiktok: "@tiyayyy3",
    linkedin: "@Dream Me"
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // TODO: Implement actual form submission logic with email service
    // For now, this shows a success message
    setTimeout(() => {
      console.log("Form submitted:", formData);
      toast({
        title: "Message Received",
        description: "Thank you for your inquiry. I will respond within 2-3 business days.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
      setIsSubmitting(false);
    }, 1000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 fade-in-up">
          <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-primary" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Let's Connect</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Have a project idea or collaboration opportunity? I'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Contact Information - CONTENT: Your social media links */}
          <div className="md:col-span-2 fade-in-up">
            <div className="glass-card p-8 rounded-md border border-glass-border h-full">
              <h2 className="font-serif text-2xl font-semibold mb-6 text-foreground">
                Contact Information
              </h2>

              {/* Email */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Email</p>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="text-foreground hover:text-primary transition-colors"
                      data-testid="link-email"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
                  Connect with me
                </h3>

                {/* Instagram */}
                <a
                  href={`https://instagram.com/${contactInfo.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-md hover-elevate active-elevate-2 transition-all group"
                  data-testid="link-instagram"
                >
                  <div className="w-10 h-10 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Instagram className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Instagram</p>
                    <p className="text-foreground font-medium">{contactInfo.instagram}</p>
                  </div>
                </a>

                {/* TikTok */}
                <a
                  href={`https://tiktok.com/${contactInfo.tiktok}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-md hover-elevate active-elevate-2 transition-all group"
                  data-testid="link-tiktok"
                >
                  <div className="w-10 h-10 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <SiTiktok className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">TikTok</p>
                    <p className="text-foreground font-medium">{contactInfo.tiktok}</p>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://linkedin.com/in/dream-me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-md hover-elevate active-elevate-2 transition-all group"
                  data-testid="link-linkedin"
                >
                  <div className="w-10 h-10 rounded-md bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <SiLinkedin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">LinkedIn</p>
                    <p className="text-foreground font-medium">{contactInfo.linkedin}</p>
                  </div>
                </a>
              </div>

              {/* Response Time Note */}
              <div className="mt-8 p-4 rounded-md bg-primary/5 border border-primary/20">
                <p className="text-sm text-muted-foreground">
                  I typically respond to inquiries within 2-3 business days.
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form - CONTENT: Professional inquiry form */}
          <div className="md:col-span-3 fade-in-up">
            <div className="glass-card p-8 md:p-10 rounded-md border border-glass-border">
              <h2 className="font-serif text-2xl font-semibold mb-6 text-foreground">
                Send a Message
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium mb-2 text-foreground/90"
                  >
                    Full Name <span className="text-destructive">*</span>
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                    className="glass-card border-glass-border focus:border-primary focus:ring-primary"
                    data-testid="input-name"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium mb-2 text-foreground/90"
                  >
                    Email Address <span className="text-destructive">*</span>
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    required
                    className="glass-card border-glass-border focus:border-primary focus:ring-primary"
                    data-testid="input-email"
                  />
                </div>

                {/* Subject Field */}
                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium mb-2 text-foreground/90"
                  >
                    Subject <span className="text-destructive">*</span>
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Brief description of your inquiry"
                    required
                    className="glass-card border-glass-border focus:border-primary focus:ring-primary"
                    data-testid="input-subject"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium mb-2 text-foreground/90"
                  >
                    Message <span className="text-destructive">*</span>
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Please provide details about your project, collaboration opportunity, or inquiry..."
                    required
                    rows={6}
                    className="glass-card border-glass-border focus:border-primary focus:ring-primary resize-none"
                    data-testid="input-message"
                  />
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full gold-glow hover:scale-[1.02] transition-all duration-300"
                  size="lg"
                  data-testid="button-submit"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send className="w-4 h-4 mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
