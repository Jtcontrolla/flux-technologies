import React, { useState } from 'react';

export default function NewsletterBand() {
  const [email, setEmail] = useState('');
  const [agree, setAgree] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    console.log({ email, agree });
  };

  return (
    <section className="nb-band" aria-label="Newsletter band">
      <div className="nb-inner">
        <div className="nb-left">
          <div className="nb-label">Newsletter</div>
          <div className="nb-head">Subscribe For The Exclusive Updates</div>
        </div>

        <form className="nb-right" onSubmit={onSubmit}>
          <div className="nb-form-row">
            <input
              className="nb-input"
              placeholder="Enter Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              required
            />

            <button className="nb-subscribe" type="submit" aria-label="Subscribe">
              <span className="nb-subscribe-text">Subscribe</span>
              <span className="nb-arrow" aria-hidden>
                →
              </span>
            </button>
          </div>

          <label className="nb-agree">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            <span className="nb-agree-text">
              I agree to the{' '}
              <a href="#privacy" className="nb-privacy">
                Privacy Policy
              </a>
            </span>
          </label>
        </form>
      </div>

      <style>{`
        .nb-band{ border-top:1px solid rgba(255,255,255,0.06);}
        .nb-inner{max-width:1200px; margin:0 auto; padding:80px 80px; display:grid; grid-template-columns:1fr 1fr; gap:30px; align-items:center;}
        @media (max-width:900px){.nb-inner{padding:60px 24px; grid-template-columns:1fr;}}

        .nb-left{display:flex; flex-direction:column; gap:10px;}
        .nb-label{font-family:'Barlow',sans-serif; font-weight:500; font-size:13px; color:#fff; text-transform:uppercase;}
        .nb-head{font-family:'Barlow',sans-serif; font-weight:700; font-size:40px; line-height:1.2; color:#fff;}
        @media (max-width:560px){.nb-head{font-size:32px;}}

        .nb-right{display:flex; flex-direction:column; justify-content:center;}
        .nb-form-row{display:flex; align-items:flex-end; gap:18px;}
        @media (max-width:560px){.nb-form-row{flex-direction:column; align-items:stretch;}}

        .nb-input{flex:1; background:transparent; border:none; border-bottom:1px solid rgba(255,255,255,0.25); padding:10px 0; color:#fff; font-family:'Barlow',sans-serif; outline:none;}
        .nb-input::placeholder{color:rgba(255,255,255,0.45);}

        .nb-subscribe{background:transparent; border:none; color:#fff; cursor:pointer; font-family:'Barlow',sans-serif; font-weight:600; font-size:14px; display:flex; align-items:center; gap:10px; white-space:nowrap; padding:0;}
        .nb-arrow{font-size:18px;}

        .nb-agree{margin-top:16px; display:flex; align-items:flex-start; gap:10px; font-family:'Barlow',sans-serif; color:rgba(255,255,255,0.45); font-size:13px;}
        .nb-agree input{margin-top:3px; accent-color:#2979FF;}
        .nb-privacy{color:rgba(255,255,255,0.45); text-decoration:underline;}
      `}</style>
    </section>
  );
}

