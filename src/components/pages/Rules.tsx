import Background from "../Background";
import ButtonLink from "../ButtonLink";

export default function Rules() {

    return (
        <Background>
            <>
                <h1 className="text-paprika climate-crisis-date text-4xl text-center pt-24">Rules</h1>
                    <div className="bg-charcoal max-w-full lg:max-w-1/2 mx-3 lg:mx-auto  mt-12 rounded-lg p-6">
                        <h1 className="text-2xl text-paprika text-center">How it Works:</h1>
                        <ol className="text-silver text-lg mt-4 ml-8 list-decimal list-inside tracking-wider">
                            <li className="mb-6">Firstly, no using generative AI. I love claude and all of them as much as the next guy, but this is supposed to show your skills at CAD.</li>
                            <li className="mb-6">Nothing NSFW. I don't really know how you would do this, but try to keep anything here from being gorey, inappropriate, etc. This also means no hate speech!</li>
                            <li className="mb-6">No botting the leaderboards! I get notifications whenever someone gets a vote. It looks pretty weird when 1000 people vote for one guy in 2 seconds.</li>
                            <li className="mb-6">Use <span className="text-paprika">ONSHAPE!</span> I know its not industry standard, but its free and you can send links to your models. I do not have the storage space to host all of your CADs so links make it so much easier!</li>
                            <li className="mb-6">Be nice! This is supposed to be a friendly competition.</li>
                        </ol>
                    </div>
                <ButtonLink text="Go Home!" onClick="/"/>
            </>
        </Background>
    )
}