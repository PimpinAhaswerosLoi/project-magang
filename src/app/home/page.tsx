import { ReactNode } from "react"
// function ImageLogo(){
//     return <img>"<keyboard-and-mouse className="png"></keyboard-and-mouse></img>
// }

// const LogoImage = ({image}:{image : string}){
//     return <img>"keyboard-and-mouse" </img>
// }

const ArrowFunction = ({name, color} : ArrowFunctionProps) => {
    return <div style={{color: color }}> {name}</div>
}

type ArrowFunctionProps = {
    name: string
    color?: string
}

function FunctionComponent({children}:{children : ReactNode}){
    return (<div className="bg-orange-600 p-5 w-full">{children}</div>)
}

export default function HomePage(){
    return <div>
        <FunctionComponent>
            <div className="mx-auto" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <img src="/keyboard-and-mouse.png" alt="Keyboard and Mouse" width={40} />
                <ArrowFunction name="Jagoan Coding" color="#ffffff" />
                    </div>
            <div style={{ display:"flex-warp", alignItems: "center"}}>
                    <ArrowFunction name="Selamat datang di dunia CODING"/>
                    </div>    
                   
               
        </FunctionComponent>
        
        <ArrowFunction name="simpansini bananini" color="#ff0000" />
        <ArrowFunction name="tralalerotralala"  />
        <ArrowFunction name="bombardilo crocodilo" color="#ffff00" />
        <ArrowFunction name="tung tung tung sahur"  />
        
    </div>

}

