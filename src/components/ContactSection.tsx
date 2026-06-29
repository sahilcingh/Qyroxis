import { useState } from "react";
import { motion } from "framer-motion";
import { Send, CheckCircle, Loader2, AlertCircle } from "lucide-react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    challenge: "",
    description: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    // Construct the payload for Web3Forms
    const payload = {
      // REPLACE THIS KEY WITH YOUR ACTUAL WEB3FORMS ACCESS KEY
      access_key: "c06edbd5-f335-4bd8-8351-7d22f2da8a17", 
      subject: `New Project Inquiry from ${formData.name} at ${formData.company}`,
      from_name: formData.name,
      ...formData,
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        // Reset form after successful submission
        setFormData({ name: "", company: "", email: "", challenge: "", description: "" });
        
        // Return to idle state after 4 seconds
        setTimeout(() => setStatus("idle"), 4000);
      } else {
        console.error(result);
        setStatus("error");
        setTimeout(() => setStatus("idle"), 4000);
      }
    } catch (error) {
      console.error("Submission failed", error);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section id="contact" className="relative py-36 px-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial-cta" />
      <div className="absolute inset-0 noise-overlay" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px glow-line" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-[3.2rem] font-extrabold tracking-[-0.02em] mb-6 leading-[1.15]">
            Your Systems Should Be an Advantage —
            <br />
            <br></br>
            Not a Limitation.
          </h2>
          <p className="text-base text-muted-foreground max-w-xl mx-auto">
            Let's build infrastructure that supports your growth, not restricts it.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="max-w-xl mx-auto space-y-4"
        >
          {[
            { type: "text", placeholder: "Name", key: "name" as const },
            { type: "text", placeholder: "Company", key: "company" as const },
            { type: "email", placeholder: "Email", key: "email" as const },
          ].map((field) => (
            <input
              key={field.key}
              type={field.type}
              placeholder={field.placeholder}
              required
              disabled={status === "loading"}
              maxLength={field.type === "email" ? 255 : 100}
              value={formData[field.key]}
              onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
              className="w-full px-5 py-4 bg-card/60 backdrop-blur-sm border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 focus:bg-card transition-all duration-300 text-sm disabled:opacity-50"
            />
          ))}
          <textarea
            placeholder="What are you trying to solve?"
            rows={3}
            disabled={status === "loading"}
            maxLength={500}
            value={formData.challenge}
            onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
            className="w-full px-5 py-4 bg-card/60 backdrop-blur-sm border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 focus:bg-card transition-all duration-300 resize-none text-sm disabled:opacity-50"
          />
          <textarea
            placeholder="Brief description of your project"
            rows={4}
            required
            disabled={status === "loading"}
            maxLength={1000}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full px-5 py-4 bg-card/60 backdrop-blur-sm border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 focus:bg-card transition-all duration-300 resize-none text-sm disabled:opacity-50"
          />
          
          <motion.button
            type="submit"
            disabled={status === "loading"}
            whileHover={{ scale: status === "loading" ? 1 : 1.01 }}
            whileTap={{ scale: status === "loading" ? 1 : 0.98 }}
            className={`group relative w-full px-8 py-4 rounded-lg font-semibold text-sm tracking-wide overflow-hidden transition-all duration-500 flex items-center justify-center gap-2
              ${status === "success" ? "bg-emerald-600 text-white" : 
                status === "error" ? "bg-red-600 text-white" : 
                "bg-primary text-primary-foreground glow-pulse hover:shadow-[0_0_50px_-8px_hsl(var(--accent-glow)/0.5)]"} 
              disabled:opacity-80`}
          >
            {status === "loading" ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Sending Securely...</span>
              </>
            ) : status === "success" ? (
              <>
                <CheckCircle className="w-4 h-4" />
                <span>Inquiry Received! We will be in touch.</span>
              </>
            ) : status === "error" ? (
              <>
                <AlertCircle className="w-4 h-4" />
                <span>Something went wrong. Please try again.</span>
              </>
            ) : (
              <>
                <span className="relative z-10">Initiate a Strategic Discussion</span>
                <Send className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
              </>
            )}
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;



// import { useState } from "react";
// import { motion } from "framer-motion";
// import { Send, CheckCircle } from "lucide-react";

// const ContactSection = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     company: "",
//     email: "",
//     description: "",
//   });
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     // 1. Define where the email goes
//     const recipient = "contact@qyroxis.com";

//     // 2. Format the Subject Line
//     const subject = encodeURIComponent(`Strategic Discussion: ${formData.name} at ${formData.company}`);

//     // 3. Format the Body of the email
//     const body = encodeURIComponent(
//       `Name: ${formData.name}\nCompany: ${formData.company}\nEmail: ${formData.email}\n\nProject Description:\n${formData.description}`
//     );

//     // 4. Trigger the user's default email client
//     window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;

//     // 5. Show success UI and reset the form
//     setSubmitted(true);
//     setFormData({ name: "", company: "", email: "", description: "" });
    
//     // 6. Reset the button text after 3 seconds
//     setTimeout(() => setSubmitted(false), 3000);
//   };

//   return (
//     <section id="contact" className="relative py-36 px-6 overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-radial-cta" />
//       <div className="absolute inset-0 noise-overlay" />
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px glow-line" />

//       <div className="relative z-10 max-w-5xl mx-auto">
//         <motion.div
//           initial={{ opacity: 0, y: 25 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-80px" }}
//           transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
//           className="text-center mb-16"
//         >
//           <h2 className="text-3xl md:text-4xl lg:text-[3.2rem] font-extrabold tracking-[-0.02em] mb-6 leading-[1.15]">
//             Your Systems Should Be an Advantage —
//             <br />
//             Not a Limitation.
//           </h2>
//           <p className="text-base text-muted-foreground max-w-xl mx-auto">
//             Let's build infrastructure that supports your growth, not restricts it.
//           </p>
//         </motion.div>

//         <motion.form
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true, margin: "-40px" }}
//           transition={{ duration: 0.7, delay: 0.2 }}
//           onSubmit={handleSubmit}
//           className="max-w-xl mx-auto space-y-4"
//         >
//           {[
//             { type: "text", placeholder: "Name", key: "name" as const },
//             { type: "text", placeholder: "Company", key: "company" as const },
//             { type: "email", placeholder: "Email", key: "email" as const },
//           ].map((field) => (
//             <input
//               key={field.key}
//               type={field.type}
//               placeholder={field.placeholder}
//               required
//               maxLength={field.type === "email" ? 255 : 100}
//               value={formData[field.key]}
//               onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
//               className="w-full px-5 py-4 bg-card/60 backdrop-blur-sm border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 focus:bg-card transition-all duration-300 text-sm"
//             />
//           ))}
//           <textarea
//             placeholder="Brief description of your project"
//             rows={4}
//             required
//             maxLength={1000}
//             value={formData.description}
//             onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//             className="w-full px-5 py-4 bg-card/60 backdrop-blur-sm border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 focus:bg-card transition-all duration-300 resize-none text-sm"
//           />
//           <motion.button
//             type="submit"
//             whileHover={{ scale: 1.01 }}
//             whileTap={{ scale: 0.98 }}
//             className={`group relative w-full px-8 py-4 rounded-lg font-semibold text-sm tracking-wide overflow-hidden transition-all duration-500 flex items-center justify-center gap-2
//               ${submitted ? "bg-emerald-600 text-white shadow-none" : "bg-primary text-primary-foreground glow-pulse hover:shadow-[0_0_50px_-8px_hsl(var(--accent-glow)/0.5)]"}
//             `}
//           >
//             {submitted ? (
//               <>
//                 <CheckCircle className="w-4 h-4" />
//                 <span>Opening Email Client...</span>
//               </>
//             ) : (
//               <>
//                 <span className="relative z-10">Initiate a Strategic Discussion</span>
//                 <Send className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
//                 <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-in-out" />
//               </>
//             )}
//           </motion.button>
//         </motion.form>
//       </div>
//     </section>
//   );
// };

// export default ContactSection;