import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';
import { setCredentials } from '../redux/slices/authSlice.js';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm();

  const onSubmit = (data) => {
    dispatch(
      setCredentials({
        token: 'demo-token',
        user: {
          name: data.email.includes('admin') ? 'Admin User' : 'Customer User',
          email: data.email,
          role: data.email.includes('admin') ? 'admin' : 'customer'
        }
      })
    );
    toast.success('Logged in successfully');
    navigate(data.email.includes('admin') ? '/admin' : '/dashboard');
  };

  return (
    <section className="section-padding bg-section">
      <div className="container-luxury flex justify-center">
        <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md rounded-lg bg-white p-8 shadow-luxury">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Secure Access</p>
          <h1 className="mt-3 font-heading text-3xl font-extrabold">Login</h1>
          <div className="mt-8 grid gap-4">
            <Input
              label="Email"
              type="email"
              placeholder="customer@somnera.com"
              error={errors.email?.message}
              {...register('email', { required: 'Email is required' })}
            />
            <Input
              label="Password"
              type="password"
              placeholder="Enter password"
              error={errors.password?.message}
              {...register('password', { required: 'Password is required' })}
            />
            <Button type="submit" variant="gold" className="w-full">Login</Button>
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Use an email containing "admin" to open the admin dashboard demo.
          </p>
          <div className="mt-5 flex justify-between text-sm font-semibold">
            <Link className="text-gold" to="/register">Create account</Link>
            <Link className="text-gold" to="/forgot-password">Forgot password?</Link>
          </div>
        </form>
      </div>
    </section>
  );
}
