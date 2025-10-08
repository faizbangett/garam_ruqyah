import React from "react";

function Contact() {
    return (        
        <section className="contact-section card">
          <h2 className="card-title">Get in Touch</h2>
          <div className="contact-grid">
            <div className="contact-info">
              <h3 className="contact-title">Contact Information</h3>
              <div className="contact-item">
                <strong>Email:</strong> garamruqyah@gmail.com
              </div>
              <div className="contact-item">
                <strong>Phone:</strong> +62 812-3456-7890
              </div>
              <div className="contact-item">
                <strong>Address:</strong> 123 Tech Street, Innovation City, IC 12345
              </div>
            </div>
            <div className="contact-form">
              <h3 className="contact-title">Send us a Message</h3>
              <form className="contact-form-fields">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input type="text" id="name" className="form-input" placeholder="Your name" />
                </div>
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input type="email" id="email" className="form-input" placeholder="your.email@example.com" />
                </div>
                <div className="form-group">
                  <label htmlFor="message" className="form-label">Message</label>
                  <textarea id="message" className="form-textarea" rows="4" placeholder="Your message..."></textarea>
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">Send Message</button>
                  <button type="reset" className="btn btn-outline">Clear Form</button>
                </div>
              </form>
            </div>
          </div>
        </section>
    );
}

export default Contact;