import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';

export default function ForgotPasswordPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const onSubmit = () => toast.success('Password reset email UI submitted');

  return (
    <section className="section-padding bg-section">
      <div className="container-luxury flex justify-center">
        <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md rounded-lg bg-white p-8 shadow-luxury">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Account Recovery</p>
          <h1 className="mt-3 font-heading text-3xl font-extrabold">Forgot Password</h1>
          <p className="mt-3 text-sm text-slate-600">Enter your email to receive a password reset link.</p>
          <div className="mt-8 grid gap-4">
            <Input label="Email" type="email" error={errors.email?.message} {...register('email', { required: 'Email is required' })} />
            <Button type="submit" variant="gold">Send Reset Link</Button>
          </div>
        </form>
      </div>
    </section>
  );
}
