import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import SubHeading from '../SubHeading/SubHeading';
// import './Newsletter.scss';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();                                       
    const templateParams = {
      to_name: "Phil",
      to_email: "desertdelivery702@gmail.com",  // Ensure this matches your EmailJS template fields
      from_email: email,  // The email from the user input
      message: "Subscribe to our Newsletter!", // Content of an automatic message sent to your emailJS account.
    };

    emailjs.send('service_xdbkwb6', 'template_3tdtdpe', templateParams, 'Awfm6Tw59upJUhlO5')
      .then(
        (response) => {
          console.log('SUCCESS:', response); //'SUCCESS" is what you see into your console.log Browser.
          setMessage('Thank you for subscribing!'); // That is what the user sees after submitting the form.
          setEmail('');
        },
        (error) => {
          console.log('FAILED:', error);
          setMessage('Something went wrong. Please try again.');
        }
      );
  };

  return (
    <div className="app__newsletter">
      <div className="app__newsletter-heading">
        <SubHeading title="Newsletter" />
        <h1 className="headtext__cormorant">Subscribe To Our Newsletter</h1>
        <p className="p__opensans">And never miss the latest updates!</p>
      </div>
      <form onSubmit={handleSubmit} className="app__newsletter-input flex__center">
        <input
          type="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          required
          autoComplete="email" // ✅ FIXED: Added autocomplete for better autofill
        />
        <button type="submit" className="custom__button7">Subscribe</button>
      </form>
      {message && <p className="app__newsletter-message">{message}</p>}
    </div>
  );
};

export default Newsletter;































// import React, { useState } from 'react';
// import SubHeading from '../SubHeading/SubHeading';
// import './Newsletter.css';

// const Newsletter = () => {
//   const [email, setEmail] = useState('');
//   const [message, setMessage] = useState('');

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const response = await fetch('https://formspree.io/f/your-endpoint', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ email }),
//     });

//     if (response.ok) {
//       setMessage('Thank you for subscribing!');
//       setEmail('');
//     } else {
//       setMessage('Something went wrong. Please try again.');
//     }
//   };

//   return (
//     <div className="app__newsletter">
//       <div className="app__newsletter-heading">
//         <SubHeading title="Newsletter" />
//         <h1 className="headtext__cormorant">Subscribe To Our Newsletter</h1>
//         <p className="p__opensans">And never miss the latest Updates!</p>
//       </div>
//       <form onSubmit={handleSubmit} className="app__newsletter-input flex__center">
//         <input
//           type="email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           placeholder="Enter your email address"
//           required
//         />
//         <button type="submit" className="custom__button">Subscribe</button>
//       </form>
//       {message && <p className="app__newsletter-message">{message}</p>}
//     </div>
//   );
// };

// export default Newsletter;





















// // import React from 'react';

// // import SubHeading from '../SubHeading/SubHeading';
// // import './Newsletter.css';

// // const Newsletter = () => (
// //   <div className="app__newsletter">
// //     <div className="app__newsletter-heading">
// //       <SubHeading title="Newsletter" />
// //       <h1 className="headtext__cormorant">Subscribe To Our Newsletter</h1>
// //       <p className="p__opensans">And never miss latest Updates!</p>
// //     </div>
// //     <div className="app__newsletter-input flex__center">
// //       <input type="email" placeholder="Enter your email address" />
// //       <button type="button" className="custom__button">Subscribe</button>
// //     </div>
// //   </div>
// // );

// // export default Newsletter;