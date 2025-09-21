export default function Technology(props) {
  return (
    <div className="text-white p-6 max-w-2xl">
      <div className="flex gap-4 mb-6 justify-center items-center">
        <h1 className="text-gray-400">03</h1>
        <h1 className="text-gray-200 text-lg">SPACE LAUNCH 101</h1>
      </div>

      <div className="flex flex-col items-center">
        <img
          src={props.image}
          alt={props.name}
          className="my-3 object-cover object-center object-fit h-100 w-auto rounded-md"
        />
        <p className="flex justify-center items-center text-center uppercase tracking-wide text-gray-300 mt-4">
          THE TERMINOLOGY
        </p>
        <h1 className="font-bold text-3xl mb-4">{props.name}</h1>
        <p className="text-center">{props.text}</p>
      </div>
    </div>
  );
}
