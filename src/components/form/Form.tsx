import { useState, useRef } from 'react';
import type { User } from '../../types/User';
import { validate } from '../../utils/validate';
import { Link } from 'react-router-dom';
import emailjs from '@emailjs/browser';

//  Site para envio de email
//https://www.emailjs.com/docs/tutorial/overview/
function Form() {
  const form = useRef<HTMLFormElement | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [agree, setAgree] = useState(false);

  const [errors, setErrors] = useState<User | null>(null);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setErrors(null);

    const data: User = {
      name,
      email,
      agree,
    };

    const validateErrors = validate(data);
    console.log(data);

    if (Object.keys(validateErrors).length > 0) {
      setErrors(validateErrors);
      return;
    }

    setName('');
    setEmail('');
    setAgree(false);

    if (!form.current) return;

    emailjs
      .sendForm('service_2qan2lr', 'template_3cxfpal', form.current, {
        publicKey: 'cw_FVdyj0qi4jTEw0',
      })
      .then(
        () => {
          alert('Email enviado com sucesso!');
        },
        (error: { text: string }) => {
          alert('Falha ao enviar: ' + error.text);
        },
      );
  };

  return (
    <form className="flex flex-col gap-3" ref={form} onSubmit={sendEmail}>
      <div className="mb-2 flex flex-col">
        <input
          type="text"
          name="name"
          placeholder="Digite o seu nome"
          className="rounded-[5px] border border-gray-300 px-2 py-2 text-sm placeholder:text-sm placeholder:text-stone-400"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors?.name && (
          <small className="mt-1 text-red-500 text-xs">{errors?.name}</small>
        )}
      </div>
      <div className="mb-4 flex flex-col">
        <input
          type="text"
          name="email"
          placeholder="Seu email principal"
          className="rounded-[5px] border border-gray-300 px-2 py-2 text-sm placeholder:text-sm placeholder:text-stone-400"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors?.email && (
          <small className="mt-1 text-red-500 text-xs">{errors?.email}</small>
        )}
      </div>

      <div className="flex flex-col">
        <Link to="/terms">
          <span className="underline hover:text-blue-300">Leia os termos</span>
        </Link>

        <div className="flex items-center gap-2">
          <input
            className="accent-blue-600"
            type="checkbox"
            name="check"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />
          <label className="text-sm" htmlFor="">
            Concordo com os termos
          </label>
        </div>
        {errors?.agree && (
          <small className="mt-1 text-red-500 text-xs">{errors?.agree}</small>
        )}
      </div>
      <button
        type="submit"
        className="rounded-[5px] bg-[#0070f3] px-4 py-2 font-medium text-sm text-white shadow-2xl transition-all hover:bg-[#1e83f7]"
      >
        Inscreva-se (Gratis)
      </button>
    </form>
  );
}

export default Form;
