import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import Button from '../common/Button.jsx';
import Input from '../common/Input.jsx';
import Select from '../common/Select.jsx';
import Textarea from '../common/Textarea.jsx';

const interestOptions = [
  { label: 'Franchise Enquiry', value: 'franchise' },
  { label: 'Dealer Enquiry', value: 'dealer' },
  { label: 'Distributor Enquiry', value: 'distributor' },
  { label: 'Customer Support', value: 'customer' }
];

export default function LeadForm({ defaultInterest = 'franchise' }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      interest: defaultInterest
    }
  });

  const onSubmit = (data) => {
    console.info('Lead submitted', data);
    toast.success('Enquiry submitted successfully');
    reset({ interest: defaultInterest });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 rounded-lg border border-slate-100 bg-white p-6 shadow-sm">
      <Input
        label="Full Name"
        placeholder="Enter your name"
        error={errors.name?.message}
        {...register('name', { required: 'Name is required' })}
      />
      <Input
        label="Mobile Number"
        placeholder="Enter mobile number"
        error={errors.phone?.message}
        {...register('phone', { required: 'Mobile number is required' })}
      />
      <Input
        label="Email"
        type="email"
        placeholder="Enter email address"
        error={errors.email?.message}
        {...register('email', { required: 'Email is required' })}
      />
      <Select label="Interest" options={interestOptions} {...register('interest')} />
      <Textarea label="Message" placeholder="Tell us about your requirement" {...register('message')} />
      <Button type="submit" variant="gold">Submit Enquiry</Button>
    </form>
  );
}
