import { Projects } from "../../constants/Projectdata"
import Projectchild from "./Projectchild"

function Projectparent() {
  return (
    <div>


      <h1 className="pt-20 font-bold uppercase text-green-500 text-xl text-center">My Projects</h1>
      <div className="grid sm:grid-cols-3 gap-6 justify-center items-center px-10 py-5">
        {
          Projects.map((proj) => (
            <Projectchild
              key={proj.id}
              image={proj.image}
              title={proj.title}
              description={proj.desc}
              url={proj.url}
              button={proj.button}
            />


          ))
        }
      </div>

    </div>

  )
}

export default Projectparent