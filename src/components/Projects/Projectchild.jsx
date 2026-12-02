
function Projectchild(props) {
  return (
    <div className="text-center flex flex-col gap-3 border border-gray-300 px-3 py-3 hover:scale-102 transition duration-500 ease-in-out">
      <img src={props.image} alt={props.title} />
      <h1 className="font-bold sm:text-xl text-green-500">{props.title}</h1>
      <p className="text-gray-600 leading-8 text-justify px-1">{props.description}</p>


      <a href={props.url} target="_blank">

        <button className="bg-green-500 text-white px-4 py-2">{props.button}</button>

      </a>

    </div>
  )
}

export default Projectchild


//props - properties
//to pass data from parent component to child component