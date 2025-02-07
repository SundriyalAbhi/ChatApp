import React, { useContext, useState } from 'react';
import { AuthContext } from '@/app/context/AuthContext';
import { useRouter } from 'next/navigation';
import { Bounce, toast } from 'react-toastify';

export const SignIn = ({ setMode }) => {
  const [formData, setFormData] = useState({});
  const { Authdispatch, UserSignIn } = useContext(AuthContext);
  const router = useRouter();

  const handleSubmit = async (event) => {
    event.preventDefault(); // Prevent page reload
    try {
      if (formData?.email && formData?.password) {
        const logindata = await UserSignIn(formData);

        if (logindata === 404) {
          toast.error('User does not exist', {
            position: 'top-center',
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: 'light',
            transition: Bounce,
          });
        } else if (logindata === 401) {
          toast.error('Wrong password', {
            position: 'top-center',
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: 'light',
            transition: Bounce,
          });
        }

        if (logindata?.status === 200) {
          toast.info("login successful",{
            position: 'top-center',
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: 'light',
            transition: Bounce,
          })
          Authdispatch({
            type: 'SIGN_IN',
            payload: logindata.data,
          });
          router.push('/');
        }
      } else {
        toast.error('Please fill out the form', {
          position: 'top-center',
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          theme: 'light',
          transition: Bounce,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{ height: '100%' }}
    >
      <div
        className="card p-3 d-flex justify-content-center align-items-center"
        style={{ backgroundColor: '#f2f2f2', width: '400px' }}
      >
        <h5
          className="d-flex justify-content-center align-items-center"
          style={{ fontFamily: 'sans-serif', fontWeight: '700' }}
        >
          Signin
        </h5>
        <form onSubmit={handleSubmit}>
          <div className="form-group mt-3 mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Enter Email"
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, email: e.target.value }))
              }
              style={{
                borderRadius: '6px',
                backgroundColor: '#e6e6e6',
                width: '300px',
              }}
            />
          </div>

          <div className="form-group mt-4">
            <input
              type="password"
              className="form-control"
              placeholder="Enter Password"
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, password: e.target.value }))
              }
              style={{
                borderRadius: '6px',
                backgroundColor: '#e6e6e6',
                width: '300px',
              }}
            />
          </div>
          <br />
          <button
            type="submit"
            className="btn btn-outline-primary"
            style={{ borderRadius: '10px', width: '160px',marginLeft:"60px" }}
          >
            Signin!
          </button>
          <br />
        </form>
        <button
          className="btn btn-link w-100 mt-2"
          onClick={() => {
            setMode('signup');
          }}
        >
          Don't Have An Account? Signup!
        </button>
        <br />
      </div>
    </div>
  );
};
