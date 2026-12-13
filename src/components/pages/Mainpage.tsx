import Background from "../Background";
import ButtonLink from "../ButtonLink";

export default function Mainpage() {

    return(
        <Background>
            <>
                <h1 className="climate-crisis-date text-paprika text-6xl text-center pt-24">Slicle</h1>
                <p className="text-center text-silver mt-6 text-xl">The daily CAD game.</p>

                <div className="bg-charcoal max-w-full lg:max-w-1/2 mx-3 lg:mx-auto mt-12 rounded-lg p-6">
                    <h1 className="text-2xl text-paprika text-center">How it Works:</h1>
                    <ol className="text-silver text-lg mt-4 ml-8 list-decimal list-inside">
                        <li>A random CAD prompt is chosen every day.</li>
                        <li>
                            You create a 3D model based on the prompt (please check our rules <a href="/rules" className="text-paprika hover:underline cursor-pointer"> here</a> for more info).</li>
                        <li>Vote for whoever has the best model!</li>
                        <li>The winner is announced the next day, and all other models are deleted. (i dont have the storage space)</li>
                    </ol>
                </div>

                <div className="text-center mt-12">
                    <h1 className="climate-crisis-date text-paprika text-3xl text-center mt-12">Past Winners</h1>
                    so we dont have any. 
                </div>

                <ButtonLink text="Login to get Started!" onClick="/login"/>
            </>
        </Background>
    )
}