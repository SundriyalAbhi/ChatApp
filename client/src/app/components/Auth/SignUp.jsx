import React, { useContext, useState } from 'react';
import { Bounce, toast } from 'react-toastify';
import { AuthContext } from '@/app/context/AuthContext';

export const SignUp = ({ setMode }) => {
  const [formData, setFormData] = useState({});
  const { UserSignUp } = useContext(AuthContext);

  async function handleSubmit(e) {
    e.preventDefault(); // Prevent form reload
    try {
      if (
        formData?.username &&
        formData?.email &&
        formData?.password &&
        formData?.confirmPassword
      ) {
        if (formData.password === formData.confirmPassword) {
          const status = await UserSignUp(formData);
          if (status === 200) {
            toast.info('SignUp successful', {
              position: 'top-center',
              autoClose: 3000,
              theme: 'light',
              transition: Bounce,
            });
            setTimeout(() => setMode('signin'), 3000);
          }
        } else {
          toast.error("Passwords don't match", {
            position: 'top-center',
            autoClose: 5000,
            theme: 'light',
            transition: Bounce,
          });
        }
      } else {
        toast.error('Please fill out the form', {
          position: 'top-center',
          autoClose: 5000,
          theme: 'light',
          transition: Bounce,
        });
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div
        className="card p-4 shadow-lg"
        style={{ backgroundColor: '#f8f9fa', maxWidth: '500px', borderRadius: '12px' }}
      >
        <h2 className="text-center mb-4">Signup</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              type="text"
              className="form-control mb-3"
              placeholder="Username"
              onChange={(e) => setFormData((prev) => ({ ...prev, username: e.target.value }))}
              style={{ borderRadius: '6px', backgroundColor: '#e6e6e6' }}
            />
          </div>

          <div className="form-group mt-2">
            <input
              type="email"
              className="form-control mb-3"
              placeholder="Email"
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              style={{ borderRadius: '6px', backgroundColor: '#e6e6e6' }}
            />
          </div>

          <div className="form-group mt-2">
            <input
              type="password"
              className="form-control mb-3"
              placeholder="Password"
              onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
              style={{ borderRadius: '6px', backgroundColor: '#e6e6e6' }}
            />
          </div>

          <div className="form-group mt-2">
            <input
              type="password"
              className="form-control mb-3"
              placeholder="Confirm Password"
              onChange={(e) => setFormData((prev) => ({ ...prev, confirmPassword: e.target.value }))}
              style={{ borderRadius: '6px', backgroundColor: '#e6e6e6' }}
            />
          </div>

          <label>Profile Picture</label>
          <input
            type="file"
            className="form-control mb-3"
            onChange={(e) => {
              const fileReader = new FileReader();
              fileReader.readAsDataURL(e.target.files[0]);
              fileReader.onload = (event) => {
                setFormData((prev) => ({ ...prev, ProfilePicture: event.target.result }));
              };
            }}
          />

          <div className="text-center mb-3">
            {formData.ProfilePicture && (
              <img
                src={formData.ProfilePicture}
                className="rounded-circle"
                style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                alt="Profile"
              />
            )}
          </div>

          <button type="submit" className="btn btn-primary w-100 mb-3">
            Signup!
          </button>
        </form>

        <button
          className="btn btn-outline-secondary w-100"
          onClick={() => setMode('signin')}
        >
          Already have an account? Signin!
        </button>
      </div>
    </div>
  );
};
