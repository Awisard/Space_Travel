export default function Crew(props) {
  return (
    <div className="bg-[url('/Crew_bg.png')] bg-cover bg-center min-h-screen flex flex-col lg:flex-row items-center justify-center p-6">
      
      <div className="flex-1 flex justify-center items-center">
        <img
          src={props.image}
          alt="Crew"
          className="w-2/3 h-auto lg:w-1/2 object-contain"
        />
  
      </div>


      <div className="flex-1 text-white flex flex-col justify-center items-center lg:items-start lg:mt-0">
        <div className="flex justify-center lg:justify-start gap-4 mb-6">
          <h1 className="text-gray-400">02</h1>
          <h1 className="text-gray-200 text-lg">MEET YOUR CREW</h1>
        </div>
        <p className="text-sm uppercase tracking-widest text-gray-400 mb-2">{props.title}</p>
        <h1 className="font-bold text-3xl mb-4">{props.name}</h1>
        <p className="text-center lg:text-left max-w-md">{props.text}</p>
      </div>
    </div>
  );
}
