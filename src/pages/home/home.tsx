import Form from '../../components/form/Form';

function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center">
      <h1 className="tesxt-[2rem] mb-10 max-w-20 font-bold text-black">
        <img
          className="rounded-[100%]"
          src="https://filipedeschamps.com.br/avatar-big.png"
          alt="deschamps"
        />
      </h1>
      <p className="mb-7 max-w-[600px] text-center font-bold text-4xl text-black">
        Notícias de Tecnologia para quem não tem tempo de ler notícias.
      </p>
      <span className="font-bold text-[12px]">Releitura para estudos**</span>
      <div className="w-96 rounded-lg px-4 py-5">
        <Form />
      </div>
      <p className="mt-2 w-96 text-center text-black text-xs">
        Ao se inscrever, voce passara a receber os nossos e-mails com as
        melhores dicas, novidades e ofertas todos os dias!!
      </p>
    </div>
  );
}

export default Home;
