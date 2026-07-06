import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import Button from '../common/Button.jsx';
import Input from '../common/Input.jsx';

export default function Newsletter() {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = () => {
    toast.success('Subscribed to Somnera updates');
    reset();
  };

  return (
    <section className="bg-white py-14">
      <div className="container-luxury rounded-lg bg-primary p-8 text-white md:p-10">
        <div className="grid gap-6 md:grid-cols-[1fr_420px] md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Newsletter</p>
            <h2 className="mt-3 font-heading text-3xl font-extrabold">Get sleep tips and offers.</h2>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 sm:flex-row">
            <Input className="border-white/20" type="email" placeholder="Enter email address" {...register('email', { required: true })} />
            <Button type="submit" variant="gold">Subscribe</Button>
          </form>
        </div>
      </div>
    </section>
  );
}
