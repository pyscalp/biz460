import { useForm } from 'react-hook-form';
import FormField from './FormField';
import Button from './Button';

/**
 * ContactForm component for user inquiries.
 */
function ContactForm() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log('Form submitted:', data);
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset(); // Reset form fields after submission
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-lg shadow-lg">
      <h3 className="text-2xl font-bold text-dark mb-6 text-center">Kirim Pesan kepada Kami</h3>

      <FormField
        label="Nama Lengkap"
        name="name"
        register={register}
        errors={errors}
        placeholder="Nama Anda"
        validationRules={{ required: 'Nama lengkap wajib diisi.' }}
      />

      <FormField
        label="Email"
        name="email"
        type="email"
        register={register}
        errors={errors}
        placeholder="email@contoh.com"
        validationRules={{
          required: 'Email wajib diisi.',
          pattern: {
            value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
            message: 'Format email tidak valid.',
          },
        }}
      />

      <FormField
        label="Subjek"
        name="subject"
        register={register}
        errors={errors}
        placeholder="Subjek pesan Anda"
        validationRules={{ required: 'Subjek wajib diisi.' }}
      />

      <FormField
        label="Pesan Anda"
        name="message"
        type="textarea"
        register={register}
        errors={errors}
        placeholder="Tulis pesan Anda di sini..."
        validationRules={{ required: 'Pesan wajib diisi.' }}
      />

      <div className="text-center mt-6">
        <Button type="submit" variant="primary">
          Kirim Pesan
        </Button>
      </div>
    </form>
  );
}

export default ContactForm;