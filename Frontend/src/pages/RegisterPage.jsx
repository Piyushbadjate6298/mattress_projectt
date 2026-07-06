import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import Button from '../components/common/Button.jsx';
import Input from '../components/common/Input.jsx';

export default function RegisterPage() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();

  const onSubmit = () => toast.success('Registration UI validated successfully');

  return (
    <section className="section-padding bg-section">
      <div className="container-luxury flex justify-center">
        <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-xl rounded-lg bg-white p-8 shadow-luxury">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Create Account</p>
          <h1 className="mt-3 font-heading text-3xl font-extrabold">Register</h1>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Input label="Full Name" error={errors.name?.message} {...register('name', { required: 'Name is required' })} />
            <Input label="Mobile Number" error={errors.phone?.message} {...register('phone', { required: 'Phone is required' })} />
            <Input className="md:col-span-2" label="Email" type="email" error={errors.email?.message} {...register('email', { required: 'Email is required' })} />
            <Input label="Password" type="password" error={errors.password?.message} {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Minimum 6 characters' } })} />
            <Input label="Confirm Password" type="password" error={errors.confirmPassword?.message} {...register('confirmPassword', { validate: (value) => value === watch('password') || 'Passwords do not match' })} />
          </div>
          <Button type="submit" variant="gold" className="mt-6 w-full">Create Account</Button>
        </form>
      </div>
    </section>
  );
}
