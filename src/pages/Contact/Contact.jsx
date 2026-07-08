import { useState } from "react";
import { motion } from "motion/react";
import { Mail, MessageSquare, MapPin, Send, HelpCircle, ChevronDown, ChevronUp } from "lucide-react";
import Button from "../../components/Common/Button/Button";
import "./Contact.css";
export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("order");
  const [message, setMessage] = useState("");
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [openFAQ, setOpenFAQ] = useState(0);
  const faqs = [
    {
      q: "HOW ARE STOCK RE-DROPS OR RE-SUPPLIES CALIBRATED?",
      a: "Our seasonal capsules are built in restricted volumes with certified organic mills in Portugal. Once a drop sells out, we generally do not restock those exact specifications, ensuring exclusive garment lineages. Discontinued pieces are vaulted inside the Archive catalog."
    },
    {
      q: "WHAT COORDINATES DO SHIPMENTS DEPART FROM?",
      a: "All orders depart from our primary logistics hubs in Tokyo, Japan, or Lisbon, Portugal, depending on capsule origin. We dispatch using DHL Express and FedEx Insured systems globally."
    },
    {
      q: "CAN I CANCEL OR EXPEDITE AN ACTIVE ORDER?",
      a: "Once an order enters the blockchain processing stage (usually within 2 rotations of placement), coordinates are locked and cannot be altered. Contact the support stream immediately with your Order ID for urgent requests."
    },
    {
      q: "WHAT LOGISTICS ENCOMPASS RETURN COORDINATES?",
      a: "We authorize returns on unworn, unaltered garments with security tags active within 14 rotations of receipt. Refund sums exclude transport fees. Sale or vaulted Archive garments are classified as final releases."
    }
  ];
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setIsSending(true);
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      setName("");
      setEmail("");
      setMessage("");
    }, 1500);
  };
  return <div className="page-container contact-page-root">
      <div className="content-wrapper section-padding">
        
        {
    /* Header Block */
  }
        <div className="contact-header-block">
          <span className="contact-header-meta text-mono text-accent-red">[ COMMUNICATIONS_STATION ]</span>
          <h1 className="contact-header-title text-display">CONNECT WITH US</h1>
          <p className="contact-header-subtitle text-subtitle">
            Register custom commissions, log order concerns, or locate physically active design ateliers.
          </p>
        </div>

        {
    /* Core communications row */
  }
        <div className="contact-main-grid">
          
          {
    /* Left panel - Support Channels & Coordinates */
  }
          <div className="contact-coords-block">
            <h2 className="contact-section-title text-mono">[ SECTOR_COORDINATES ]</h2>
            
            <div className="coord-cards-list">
              {
    /* Card 1: Email */
  }
              <div className="coord-card glass-effect">
                <Mail className="text-accent-red coord-icon" size={20} />
                <div className="coord-info">
                  <h4 className="coord-label text-mono-bold">SUPPORT STREAM</h4>
                  <p className="coord-value text-body">support@streetweararchive.co</p>
                  <p className="coord-meta text-mono">RESPONSE TIME: &lt; 24 HOURS</p>
                </div>
              </div>

              {
    /* Card 2: HQ Coordinates */
  }
              <div className="coord-card glass-effect">
                <MapPin className="text-accent-red coord-icon" size={20} />
                <div className="coord-info">
                  <h4 className="coord-label text-mono-bold">ATELIER HQ</h4>
                  <p className="coord-value text-body">Shibuya District, Tokyo, JP</p>
                  <p className="coord-meta text-mono">STATION COORDINATES: 35.6580° N</p>
                </div>
              </div>

              {
    /* Card 3: Business Rotations */
  }
              <div className="coord-card glass-effect">
                <MessageSquare className="text-accent-red coord-icon" size={20} />
                <div className="coord-info">
                  <h4 className="coord-label text-mono-bold">SUPPORT ROTATIONS</h4>
                  <p className="coord-value text-body">Monday – Friday</p>
                  <p className="coord-meta text-mono">09:00 – 18:00 JST</p>
                </div>
              </div>
            </div>
          </div>

          {
    /* Right panel - Direct Transmission Feedback Form */
  }
          <div className="contact-form-block">
            <div className="contact-form-card glass-effect">
              {!isSent ? <form onSubmit={handleSendMessage} className="contact-form">
                  <h3 className="form-card-title text-mono-bold">ESTABLISH_DIRECT_TRANSMISSION</h3>
                  
                  <div className="form-input-group">
                    <label className="form-input-label text-mono">NAME_OR_CALLSIGN</label>
                    <input
    type="text"
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="ENTER_NAME"
    className="form-input-field"
    required
    disabled={isSending}
  />
                  </div>

                  <div className="form-input-group2">
                    <div className="form-input-group">
                      <label className="form-input-label text-mono">EMAIL_COORDINATES</label>
                      <input
    type="email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    placeholder="ENTER_EMAIL"
    className="form-input-field"
    required
    disabled={isSending}
  />
                    </div>

                    <div className="form-input-group">
                      <label className="form-input-label text-mono">SUBJECT_CHAMBER</label>
                      <select
    value={topic}
    onChange={(e) => setTopic(e.target.value)}
    className="form-select-field text-mono"
    disabled={isSending}
  >
                        <option value="order">ORDER LOGISTICS</option>
                        <option value="commission">CUSTOM COMMISSION</option>
                        <option value="press">PRESS & MEDIA</option>
                        <option value="other">GENERAL INQUIRY</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-input-group">
                    <label className="form-input-label text-mono">TRANSMISSION_CONTENT</label>
                    <textarea
    value={message}
    onChange={(e) => setMessage(e.target.value)}
    placeholder="TYPE_YOUR_MESSAGE_SCHEMA..."
    className="form-textarea-field"
    rows={5}
    required
    disabled={isSending}
  />
                  </div>

                  <Button
    type="submit"
    variant="danger"
    size="lg"
    fullWidth
    disabled={isSending}
  >
                    {isSending ? "ESTABLISHING..." : "TRANSMIT MESSAGE"} <Send size={14} style={{ marginLeft: "8px" }} />
                  </Button>
                </form> : <motion.div
    className="contact-success-block"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
  >
                  <p className="success-icon text-accent-red animate-glow" style={{ fontSize: "3rem" }}>●</p>
                  <h3 className="success-title text-mono-bold">TRANSMISSION_DISPATCH_SUCCESS</h3>
                  <p className="success-desc text-body">
                    Your transmission payload has been decrypted and recorded inside our central relay station. Support dispatchers will interface with your email coordinates within 1 business cycle.
                  </p>
                  <Button variant="outline" size="sm" onClick={() => setIsSent(false)}>
                    ESTABLISH NEW CHANNELS
                  </Button>
                </motion.div>}
            </div>
          </div>

        </div>

        {
    /* FAQs Accordion directory block */
  }
        <div id="faq" className="contact-faq-section">
          <div className="faq-section-header">
            <HelpCircle size={24} className="text-accent-red" />
            <h2 className="faq-section-title text-section-title">FAQ DIRECTORY</h2>
          </div>

          <div className="faq-accordion-list">
            {faqs.map((faq, idx) => {
    const isOpen = openFAQ === idx;
    return <div key={idx} className="faq-accordion-item glass-effect">
                  <button
      onClick={() => setOpenFAQ(isOpen ? null : idx)}
      className="faq-trigger text-mono-bold"
    >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  {isOpen && <div className="faq-content text-body">
                      <p>{faq.a}</p>
                    </div>}
                </div>;
  })}
          </div>
        </div>

      </div>
    </div>;
}
