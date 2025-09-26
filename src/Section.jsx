export default function Section(props){
    return(
        <>
            <div className="bg-cover h-120 w-full">
                <div className="flex flex-col justify-center items-center text-white p-3">
                    <img src={props.image} alt="Planet" className="h-full w-60" />
                    <h1 className="font-bold text-3xl mb-4 font-bellefair">{props.name}</h1>
                    <p className="text-justify font-barlow">{props.text}</p>
                </div>
                <div className="flex flex-col justify-center items-center font-bellefair text-white">
                    <h2>AVG. Distance</h2>
                    <p className="font-bold text-2xl font-bellefair">{props.distance}</p>
                </div>              
            </div>
        </>

    )
}
