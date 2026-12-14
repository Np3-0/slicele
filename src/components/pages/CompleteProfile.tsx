import Background from "../Background";

export default function CompleteProfile() {
    const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
        console.log(e.target)
    }

    return (
        <Background>
            <>
                <h1 className="text-paprika text-4xl text-center pt-24">Complete Profile</h1>
                <p className="text-silver text-center text-xl mt-6 mb-8">Before you can start "sliceleing", we need some more info!</p>
                <form className="bg-charcoal max-w-full lg:max-w-1/2 mx-3 lg:mx-auto mt-12 rounded-lg p-6" onSubmit={(e) => handleSubmit(e)}>
                    
                </form>
            </>
        </Background>
    );
}