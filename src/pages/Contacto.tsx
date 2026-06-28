import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import SectionHero from '@/components/sections/SectionHero';
import SectionContainer from '@/components/sections/SectionContainer';
import Icon from '@/components/ui/Icon';
import type { IconName } from '@/components/ui/Icon';
import Button from '@/components/ui/Button';
import SEO from '@/components/SEO';
import { contact, whatsappMessages } from '@/config/contact';
import { emailjsConfig } from '@/config/emailjs';
import { servicios } from '@/data/servicios';
import { useTranslation } from 'react-i18next';

interface FormData {
  nombre: string;
  email: string;
  telefono?: string;
  empresa?: string;
  asunto: string;
  mensaje: string;
}

const Contacto: React.FC = () => {
  const { t } = useTranslation();
  const location = useLocation();
  const servicio = (location.state as { servicio?: string; producto?: string } | null)?.servicio;
  const producto = (location.state as { servicio?: string; producto?: string } | null)?.producto;

  const schema = useMemo(() => z.object({
    nombre: z.string().min(2, t('contact_page.form.val_name')),
    email: z.string().email(t('contact_page.form.val_email')),
    telefono: z.string().optional(),
    empresa: z.string().optional(),
    asunto: z.string().min(3, t('contact_page.form.val_subject')),
    mensaje: z.string().min(10, t('contact_page.form.val_message')),
  }), [t]);

  const defaults = useMemo<FormData>(() => {
    if (producto) {
      return {
        nombre: '',
        email: '',
        telefono: '',
        empresa: '',
        asunto: `Consulta sobre: ${producto}`,
        mensaje: whatsappMessages.fromProducto(producto),
      };
    }
 
    if (servicio) {
      return {
        nombre: '',
        email: '',
        telefono: '',
        empresa: '',
        asunto: `Consulta sobre: ${servicio}`,
        mensaje: whatsappMessages.fromService(servicio),
      };
    }
 
    return {
      nombre: '',
      email: '',
      telefono: '',
      empresa: '',
      asunto: '',
      mensaje: '',
    };
  }, [producto, servicio]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful, isSubmitted },
    watch,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: defaults,
    mode: 'onTouched',
  });

  const onSubmit = async (values: FormData) => {
    emailjs.init(emailjsConfig.publicKey);
    await emailjs.send(
      emailjsConfig.serviceId,
      emailjsConfig.templateId,
      {
        from_name: values.nombre,
        from_email: values.email,
        phone: values.telefono || '+54 9 341 451559',
        company: values.empresa || 'No especificada',
        subject: values.asunto,
        message: values.mensaje,
        to_email: import.meta.env.VITE_CONTACT_EMAIL,
        reply_to: values.email,
      },
      emailjsConfig.publicKey,
    );
    reset(defaults);
  };

  const handleWhatsApp = () => {
    const values = watch();
    const mensaje = `Hola, soy ${values.nombre || 'un cliente potencial'}. Me interesa contactarlos sobre: ${values.asunto || 'servicios de Grupo Ambiental Sur'}. ${values.mensaje || '¿Podrían brindarme más información?'}`;
    const url = contact.whatsappUrl(mensaje);
    const opened = window.open(url, '_blank');
    if (!opened) {
      window.location.href = url;
    }
  };

  const contactItems: { icon: IconName; title: string; content: string }[] = [
    { icon: 'mapPin', title: t('contact_page.address_title'), content: t('contact_page.address_val') },
    { icon: 'phone', title: t('contact_page.phone_title'), content: '+54 9 341 5451559' },
    { icon: 'mail', title: t('contact_page.email_title'), content: 'contacto@grupoambientalsur.com.ar' },
    { icon: 'clock3', title: t('contact_page.hours_title'), content: t('contact_page.hours_val') },
  ];

  const translatedServicioTemas = useMemo(() => servicios.map((serv) => ({
    value: serv.titulo,
    label: t(`services_page.items.${serv.slug}.titulo`, { defaultValue: serv.titulo })
  })), [t]);

  return (
    <div className="pt-20 bg-neutral-50 dark:bg-neutral-900 min-h-screen">
      <SEO
        title={t('navbar.contact')}
        description={t('contact_page.description')}
        path="/contacto"
      />

      <SectionHero
        title={t('contact_page.title')}
        subtitle={t('contact_page.subtitle')}
      />

      <SectionContainer className="py-16">
        <div className="grid lg:grid-cols-5 gap-10">
          <aside className="lg:col-span-2">
            <div className="bg-white dark:bg-neutral-900 rounded-2xl p-8 shadow-lg border border-neutral-200 dark:border-neutral-700">
              <h2 className="font-heading text-h2 text-neutral-900 dark:text-neutral-100 mb-4">
                {t('contact_page.info')}
              </h2>
              <p className="font-body text-neutral-600 dark:text-neutral-300 mb-8">
                {t('contact_page.info_desc')}
              </p>

              <div className="space-y-5">
                {contactItems.map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary-100 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 flex items-center justify-center">
                      <Icon name={item.icon} className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-body-semibold text-neutral-900 dark:text-neutral-100">{item.title}</p>
                      <p className="font-body text-sm whitespace-pre-line text-neutral-600 dark:text-neutral-300">
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-neutral-200 dark:border-neutral-700">
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 font-body-semibold"
                >
                  <Icon name="messageCircle" className="w-5 h-5" />
                  {t('contact_page.whatsapp_btn')}
                </button>
              </div>
            </div>
          </aside>

          <section className="lg:col-span-3">
            <div className="bg-white dark:bg-neutral-900 rounded-2xl p-8 shadow-lg border border-neutral-200 dark:border-neutral-700">
              <h2 className="font-heading text-h2 text-neutral-900 dark:text-neutral-100 mb-6">
                {t('contact_page.send_inquiry')}
              </h2>

              {isSubmitted && (
                <div
                  className={`mb-6 rounded-lg p-4 border ${
                    isSubmitSuccessful
                      ? 'bg-primary-50 border-primary-200 text-primary-800 dark:bg-primary-900/20 dark:border-primary-700 dark:text-primary-200'
                      : 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-700 dark:text-red-200'
                  }`}
                >
                  {isSubmitSuccessful
                    ? t('contact_page.form.success')
                    : t('contact_page.form.error')}
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid md:grid-cols-2 gap-4">
                  <Field label={t('contact_page.form.name')} error={errors.nombre?.message}>
                    <input {...register('nombre')} className={inputClass(errors.nombre?.message)} placeholder={t('contact_page.form.name_placeholder')} />
                  </Field>
                  <Field label={t('contact_page.form.email')} error={errors.email?.message}>
                    <input {...register('email')} type="email" className={inputClass(errors.email?.message)} placeholder={t('contact_page.form.email_placeholder')} />
                  </Field>
                </div>
 
                <div className="grid md:grid-cols-2 gap-4">
                  <Field label={t('contact_page.form.phone')} error={errors.telefono?.message}>
                    <input {...register('telefono')} className={inputClass(errors.telefono?.message)} placeholder={t('contact_page.form.phone_placeholder')} />
                  </Field>
                  <Field label={t('contact_page.form.company')} error={errors.empresa?.message}>
                    <input {...register('empresa')} className={inputClass(errors.empresa?.message)} placeholder={t('contact_page.form.company_placeholder')} />
                  </Field>
                </div>
 
                <Field label={t('contact_page.form.subject')} error={errors.asunto?.message}>
                  <select {...register('asunto')} className={inputClass(errors.asunto?.message)}>
                    <option value="">{t('contact_page.form.subject_select')}</option>
                    <option value="Consulta General">{t('contact_page.form.subject_general')}</option>
                    <option value="Solicitud de Cotización">{t('contact_page.form.subject_quote')}</option>
                    {translatedServicioTemas.map((tema) => (
                      <option key={tema.value} value={tema.value}>
                        {tema.label}
                      </option>
                    ))}
                    <option value="Soporte Técnico">{t('contact_page.form.subject_support')}</option>
                    <option value="Otro">{t('contact_page.form.subject_other')}</option>
                  </select>
                </Field>

                <Field label={t('contact_page.form.message')} error={errors.mensaje?.message}>
                  <textarea
                    {...register('mensaje')}
                    rows={6}
                    className={`${inputClass(errors.mensaje?.message)} resize-none`}
                    placeholder={t('contact_page.form.message_placeholder')}
                  />
                </Field>
 
                <div className="grid sm:grid-cols-2 gap-3">
                  <Button as="button" type="submit" disabled={isSubmitting} className="w-full">
                    {isSubmitting ? t('contact_page.form.sending') : t('contact_page.form.submit')}
                  </Button>
                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-secondary-600 hover:bg-secondary-700 text-white px-6 py-3 font-body-semibold"
                  >
                    <Icon name="messageCircle" className="w-5 h-5" />
                    {t('contact_page.form.submit_whatsapp')}
                  </button>
                </div>
              </form>

              <div className="mt-10 rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-700">
                <iframe
                  title="Ubicación Grupo Ambiental Sur"
                  src="https://www.google.com/maps?q=Rosario,+Santa+Fe,+Argentina&z=12&output=embed"
                  className="w-full h-64"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </section>
        </div>
      </SectionContainer>
    </div>
  );
};

interface FieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

const Field: React.FC<FieldProps> = ({ label, error, children }) => (
  <div>
    <label className="block text-sm font-body-semibold text-neutral-900 dark:text-neutral-100 mb-2">{label}</label>
    {children}
    {error ? <p className="text-xs text-red-600 mt-1">{error}</p> : null}
  </div>
);

const inputClass = (error?: string) =>
  `w-full px-4 py-3 rounded-lg border bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus-visible:ring-2 focus-visible:ring-primary-500 transition-colors ${
    error
      ? 'border-red-400 focus-visible:ring-red-500'
      : 'border-neutral-300 dark:border-neutral-700 focus-visible:border-primary-500'
  }`;

export default Contacto;
