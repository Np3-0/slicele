import Background from "../Background";
import ButtonLink from "../ButtonLink";

export default function Rules() {

    return (
        <Background>
            <>
                <h1 className="text-paprika climate-crisis-date text-4xl text-center pt-24">Rules</h1>
                    <div className="bg-charcoal max-w-full lg:max-w-1/2 mx-3 lg:mx-auto mt-12 rounded-lg p-6">
                        <h1 className="text-2xl text-paprika text-center">How it Works:</h1>
                        <ol className="text-silver text-lg mt-4 ml-8 list-decimal list-inside tracking-wider">
                            <li className="mb-6">Firstly, no using generative AI. I love claude and all of them as much as the next guy, but this is supposed to show your skills at CAD.</li>
                            <li className="mb-6">Nothing NSFW. I don't really know how you would do this, but try to keep anything here from being gorey, inappropriate, etc. This also means no hate speech!</li>
                            <li className="mb-6">No botting the leaderboards! I get notifications whenever someone gets a vote. It looks pretty weird when 1000 people vote for one guy in 2 seconds.</li>
                            <li className="mb-6">If you get help from another person or from online, just note it in your post.</li>
                            <li className="mb-6">Use <span className="text-paprika">ONSHAPE!</span> I know its not industry standard, but its free and you can send links to your models. I do not have the storage space to host all of your CADs so links make it so much easier!</li>
                            <li className="mb-6">Be nice! This is supposed to be a friendly competition.</li>
                            <li>All rules are subject to change. Breaking a rule can lead to your account being banned.</li>
                        </ol>
                    </div>

                    <div className="bg-charcoal max-w-full lg:max-w-1/2 mx-3 lg:mx-auto mt-12 rounded-lg p-6" id="onshape">
                        <h1 className="text-2xl text-paprika text-center">Onshape Guidelines</h1>
                        <ol className="text-silver text-lg mt-4 ml-8 list-decimal list-inside tracking-wider">
                            <li className="mb-6">No external libraries! I am <span className="text-paprika">open to changing this</span>, so email me if you want to request some exceptions.</li>
                            <li className="mb-6">Only upload your own work.</li>
                            <li className="mb-6">To upload your post, click the <span className="text-paprika">SHARE</span> button, then the <span className="text-paprika">LINK SHARING</span> tab, and change the settings to <span className="text-paprika">ANYONE CAN VIEW</span>. Copy the link that appears here.</li>
                        </ol>
                    </div>

                    <div className="bg-charcoal max-w-full lg:max-w-1/2 mx-3 lg:mx-auto mt-12 rounded-lg p-6" id="onshape">
                        <h1 className="text-2xl text-paprika text-center">Other Things</h1>
                        <ol className="text-silver text-lg mt-4 ml-8 list-decimal list-inside tracking-wider">
                            <li className="mb-6">Contact me at: <span className="text-paprika">file.np3@proton.me</span></li>
                            <li className="mb-6">This project was created for and supported by Hack Club Phantom!</li>
                            <li className="mb-6">If you want to take a look at my spaghetti code, check out the <a href="https://github.com/Np3-0/slicele" className="text-paprika hover:underline decoration-4" target="_blank">GITHUB!!!</a></li>
                        </ol>
                    </div>
                <ButtonLink text="Go Home!" onClick="/"/>
            </>
        </Background>
    )
}